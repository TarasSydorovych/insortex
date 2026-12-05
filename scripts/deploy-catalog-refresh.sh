#!/usr/bin/env bash
set -euo pipefail
umask 077

live=/var/www/insortex
process=insortex
origin=http://127.0.0.1:3000
log_dir=/root/insortex-release-logs
candidate=
backup=
stage=
switch_started=0

fail() {
  printf '%s\n' "$*" >&2
  exit 1
}

repo_git() {
  git -c safe.directory="$live" -C "$live" "$@"
}

wait_for_site() {
  local attempt
  for ((attempt=0; attempt<25; attempt++)); do
    if curl --noproxy '*' -fsS --max-time 3 -o /dev/null "$origin/ua/contact" 2>/dev/null; then
      return 0
    fi
    sleep 1
  done
  return 1
}

check_catalog() {
  curl --noproxy '*' -fsS --max-time 20 "$origin/api/category" > "$stage/categories.json" || return 1
  curl --noproxy '*' -fsS --max-time 20 "$origin/api/products" > "$stage/products.json" || return 1
  python3 - "$stage/categories.json" "$stage/products.json" <<'PY'
import json
import sys

for filename in sys.argv[1:]:
    with open(filename) as source:
        data = json.load(source)
    if not isinstance(data, list) or not data or not all(row.get("_id") for row in data):
        sys.exit("Серверна база не повернула чинний каталог.")
PY
}

restore_previous() {
  local file
  pm2 stop "$process" >/dev/null || return 1
  if [[ -d $backup/.next ]]; then
    if [[ -d $live/.next ]]; then
      mv -- "$live/.next" "$backup/replaced.next" || return 1
    fi
    mv -- "$backup/.next" "$live/.next" || return 1
  fi
  while IFS= read -r file; do
    if [[ -f $backup/source/$file ]]; then
      cp -p -- "$backup/source/$file" "$live/$file" || return 1
    else
      rm -f -- "$live/$file" || return 1
    fi
  done < "$backup/files"
  pm2 restart "$process" >/dev/null && wait_for_site
}

cleanup() {
  local result=$?
  trap - EXIT
  if ((result != 0 && switch_started)); then
    if restore_previous; then
      printf '%s\n' 'Перевірка не пройшла. Відновлено попередню версію INSORTEX.' >&2
    else
      printf 'Автоматичний відкат потребує перевірки. Резервна копія %s\n' "$backup" >&2
      exit "$result"
    fi
  fi
  if [[ -n $candidate ]]; then rm -rf -- "$candidate"; fi
  if [[ -n $stage ]]; then rm -rf -- "$stage"; fi
  exit "$result"
}

for program in npm pm2 python3 flock curl; do
  command -v "$program" >/dev/null || fail "На сервері не знайдено $program."
done
test -s "$live/.next/BUILD_ID" && test -f "$live/.env.local" && test -x "$live/node_modules/.bin/next" ||
  fail 'Потрібна чинна інсталяція INSORTEX у /var/www/insortex.'
exec 9>/root/insortex-admin-descriptions.lock
flock -n 9 || fail 'Інше оновлення INSORTEX ще виконується.'
pid=$(pm2 pid "$process")
[[ $pid =~ ^[1-9][0-9]*$ && $(readlink -f "/proc/$pid/cwd") == "$live" ]] ||
  fail 'Очікується запущений процес PM2 insortex у /var/www/insortex.'

if [[ ${1:-} == rollback ]]; then
  backup=$(realpath -- "${2:?Укажи резервну папку}")
  [[ $backup == "$live".before-catalog-refresh.* && -f $backup/files && -d $backup/.next ]] ||
    fail 'Резервну копію цього релізу не знайдено.'
  cmp -s "$backup/released-build-id" "$live/.next/BUILD_ID" ||
    fail 'Чинна збірка змінилася після цього релізу.'
  restore_previous || fail "Відкат потребує перевірки. Копія $backup"
  printf '%s\n' 'Попередню збірку відновлено.'
  exit
fi

release=$(repo_git rev-parse --verify "${1:?Укажи commit релізу}^{commit}")
mkdir -p "$log_dir"
stage=$(mktemp -d /root/insortex-catalog-refresh.XXXXXX)
trap cleanup EXIT
trap 'exit 130' INT
trap 'exit 143' TERM

for file in catalog-refresh-files.json catalog-refresh-routes.json verify-catalog-refresh.py; do
  repo_git show "$release:scripts/$file" > "$stage/$file"
done
python3 - "$live" "$stage/catalog-refresh-files.json" > "$stage/files" <<'PY'
import hashlib
import json
from pathlib import Path
import sys

site, manifest_path = map(Path, sys.argv[1:])
files = json.loads(manifest_path.read_text())
conflicts = []
for name, info in files.items():
    relative = Path(name)
    if relative.is_absolute() or ".." in relative.parts or relative.parts[0] not in {"src", "public"}:
        sys.exit(f"Неприпустимий файл релізу. {name}")
    target = site / relative
    if target.resolve() != target or (target.exists() and not target.is_file()):
        conflicts.append(name)
    elif target.exists():
        checksum = hashlib.sha256(target.read_bytes()).hexdigest()
        if checksum not in [info["sha256"], *info["previous"]]:
            conflicts.append(name)
    print(name)
if conflicts:
    sys.exit("Є відмінності в серверних файлах. Чинну збірку не змінено.\n" + "\n".join(conflicts))
PY
while IFS= read -r file; do
  mkdir -p "$stage/new/$(dirname "$file")"
  repo_git show "$release:$file" > "$stage/new/$file"
  chmod 0644 "$stage/new/$file"
done < "$stage/files"

printf '%s\n' 'Перевіряю чинний каталог і з’єднання з серверною базою.'
check_catalog || fail 'Серверний каталог не відповів. Оновлення зупинено до збірки.'

source_kb=$(du -skx --exclude=node_modules --exclude=.git --exclude=.next \
  --exclude=.next-dev --exclude=backup --exclude=backups --exclude=nohup.out "$live" | cut -f1)
build_kb=$(du -skx --exclude=images "$live/.next" | cut -f1)
free_kb=$(df -Pk "$live" | awk 'NR == 2 {print $4}')
if ((free_kb < source_kb + build_kb)); then
  fail "Для збірки потрібно орієнтовно $(((source_kb + build_kb + 1023) / 1024)) МБ. Доступно $((free_kb / 1024)) МБ."
fi

backup=$(mktemp -d "$live.before-catalog-refresh.XXXXXX")
cp -- "$stage/files" "$backup/files"
cp -p -- "$live/.next/BUILD_ID" "$backup/build-id"
while IFS= read -r file; do
  if [[ -f $live/$file ]]; then
    mkdir -p "$backup/source/$(dirname "$file")"
    cp -p -- "$live/$file" "$backup/source/$file"
  fi
done < "$stage/files"

build_log=$(mktemp "$log_dir/catalog-refresh-build.XXXXXX.log")
candidate=$(mktemp -d "$live.build-catalog-refresh.XXXXXX")
tar -C "$live" --exclude=./node_modules --exclude=./.git --exclude=./.next \
  --exclude=./.next-dev --exclude=./backup --exclude=./backups --exclude=./nohup.out \
  -cf - . | tar -C "$candidate" -xf -
ln -s -- "$live/node_modules" "$candidate/node_modules"
cp -R -- "$stage/new/." "$candidate/"
printf 'Збираю реліз. Чинний сайт працює. Журнал %s\n' "$build_log"
if ! (cd "$candidate" && NEXT_TELEMETRY_DISABLED=1 npm run build) > "$build_log" 2>&1; then
  fail "Збірка завершилася помилкою. Журнал $build_log"
fi
test -s "$candidate/.next/BUILD_ID"
cmp -s "$live/.next/BUILD_ID" "$backup/build-id" || fail 'Під час збірки чинний сайт оновився.'
for file in .env.local package.json package-lock.json next.config.mjs; do
  cmp -s "$live/$file" "$candidate/$file" || fail "Під час підготовки змінився $file."
done
while IFS= read -r file; do
  if [[ -f $backup/source/$file ]]; then
    cmp -s "$live/$file" "$backup/source/$file" || fail "Під час збірки змінився $file."
  else
    [[ ! -e $live/$file ]] || fail "Під час збірки з’явився $file."
  fi
done < "$stage/files"
check_catalog || fail 'Серверна база не відповіла після підготовки.'

switch_started=1
pm2 stop "$process" >/dev/null
mv -- "$live/.next" "$backup/.next"
mv -- "$candidate/.next" "$live/.next"
while IFS= read -r file; do
  mkdir -p "$live/$(dirname "$file")"
  cp -p -- "$stage/new/$file" "$live/$file"
  cmp -s "$stage/new/$file" "$live/$file"
done < "$stage/files"
pm2 restart "$process" >/dev/null
wait_for_site || fail 'Не вдалося запустити нову збірку через PM2.'
python3 "$stage/verify-catalog-refresh.py" "$origin"
python3 "$stage/verify-catalog-refresh.py" https://insortex.com public
cp -p -- "$live/.next/BUILD_ID" "$backup/released-build-id"
switch_started=0
printf 'Оновлення опубліковано. Резервна копія %s\n' "$backup"
printf 'Відкат bash %s rollback %q\n' "$0" "$backup"
