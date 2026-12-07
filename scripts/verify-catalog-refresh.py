import json
import sys
from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser
from pathlib import Path
from subprocess import run
from urllib.parse import urlsplit
from urllib.request import ProxyHandler, build_opener
from xml.etree import ElementTree


origin = sys.argv[1].rstrip("/")
directory = Path(__file__).parent
routes = json.loads((directory / "catalog-refresh-routes.json").read_text())
manifest = json.loads((directory / "catalog-refresh-files.json").read_text())
languages = {"ua": "uk", "en": "en", "pl": "pl", "ru": "ru"}
withdrawn_product_ids = {"6729ffbbced3f55ef81dcb2b", "673c9db10da4bc413f282343"}
withdrawn_product_paths = {
    "/ua/product/dvorivneve-vibrosyto-dlya-oblipykhy",
    "/ua/product/dvorivnevyy-kalibrator-dlya-oblipykhy",
    "/en/product/two-level-vibrating-sieve-for-sea-buckthorn",
    "/en/product/two-level-sea-buckthorn-calibrator",
    "/pl/product/dwupoziomowe-sito-wibracyjne-do-rokitnika",
    "/pl/product/dwupoziomowy-kalibrator-do-rokitnika",
    "/ru/product/dvukhurovnevoe-vybrosyto-dlya-oblepykhy",
    "/ru/product/dvukhurovnevyy-kalybrator-dlya-oblepykhy",
}


def get(path):
    if "public" in sys.argv[2:]:
        return run(
            ["curl", "--noproxy", "*", "-fsS", "--max-time", "30", "-H", "Cache-Control: no-cache", origin + path],
            check=True, stdout=-1,
        ).stdout
    with build_opener(ProxyHandler({})).open(origin + path, timeout=40) as response:
        if response.status != 200 or urlsplit(response.url).path != path:
            raise RuntimeError(f"{path} повернула HTTP {response.status} або перенаправлення")
        return response.read()


def check(condition, message):
    if not condition:
        raise RuntimeError(message)


class Page(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.links = set()
        self.home_cards = []
        self.canonicals = []
        self.alternates = {}
        self.team_cards = 0
        self.consultation = False
        self.feed(html.decode())

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        if tag == "a" and attrs.get("href"):
            self.links.add(attrs["href"])
            if attrs.get("data-category"):
                self.home_cards.append(attrs["href"])
            if attrs["href"] == "tel:+380675771375" and "aInFreeCons" in attrs.get("class", ""):
                self.consultation = True
        if tag == "link" and attrs.get("href"):
            if attrs.get("rel") == "canonical":
                self.canonicals.append(urlsplit(attrs["href"]).path)
            if attrs.get("hreflang"):
                self.alternates[attrs["hreflang"]] = urlsplit(attrs["href"]).path
        if tag == "article" and "contact_personCard__" in attrs.get("class", ""):
            self.team_cards += 1


def verify_category(task):
    language, route = task
    path = route["paths"][language]
    page = Page(get(path))
    alternates = {languages[locale]: value for locale, value in route["paths"].items()}
    alternates["x-default"] = route["paths"]["ua"]
    check(page.canonicals == [path], f"{path} має неправильну canonical")
    check(page.alternates == alternates, f"{path} має неправильні мовні посилання")
    check(all(child[language] in page.links for child in route["children"]), f"{path} бракує підкатегорій")
    check(bool(page.links & {"#collection-contact", "#berry-contact"}), f"{path} бракує посилання на форму")


if "public" in sys.argv[2:]:
    categories = [entry for entry in routes if entry["parent"]]
    verify_category(("ua", next(entry for entry in categories if "kharchovykh" in entry["paths"]["ua"])))
    verify_category(("ua", next(entry for entry in categories if "nasinnya" in entry["paths"]["ua"])))
else:
    with ThreadPoolExecutor(max_workers=3) as pool:
        list(pool.map(verify_category, [(lng, route) for lng in languages for route in routes]))
    for lng in languages:
        categories = [route["paths"][lng] for route in routes if route["parent"]]
        home = Page(get(f"/{lng}"))
        check(home.home_cards == categories, f"/{lng} має неповний список категорій")
        catalog = Page(get(f"/{lng}/catalog"))
        check(set(categories) <= catalog.links, f"/{lng}/catalog бракує посилань")
        contact = Page(get(f"/{lng}/contact"))
        check(contact.team_cards == 4 and contact.consultation, f"/{lng}/contact має неповні контакти")
    for path in manifest:
        if path.startswith("public/"):
            payload = get("/" + path[len("public/"):])
            check(payload[:4] == b"RIFF" and payload[8:12] == b"WEBP", f"{path} не завантажується як WebP")

sitemap = ElementTree.fromstring(get("/sitemap.xml"))
urls = [urlsplit(node.text).path for node in sitemap.findall(".//{*}loc")]
check(bool(urls) and len(urls) == len(set(urls)), "Порожній sitemap або дублікати URL")
url_set = set(urls)
active_product_ids = {str(product["_id"]) for product in json.loads(get("/api/products"))}
check(bool(active_product_ids), "Каталог не повернув активних товарів")
check(active_product_ids.isdisjoint(withdrawn_product_ids), "Вилучене обладнання для обліпихи ще є в каталозі")
check(url_set.isdisjoint(withdrawn_product_paths), "Вилучені URL обладнання для обліпихи ще є в sitemap")
for route in routes:
    for path in route["paths"].values():
        check((path in url_set) == route["index"], f"Статус {path} у sitemap відрізняється від очікуваного")
print(f"Категорії та sitemap перевірено. У sitemap {len(urls)} URL.", flush=True)
