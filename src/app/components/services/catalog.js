import data from "./services.json";
import editorial from "./editorial.json";
import translations from "./copy.json";
import guides from "./guides.json";
import laser from "../../img/laser/cutting-1.jpg";
import laserHero from "../../img/laser/laser-cutting-hero.webp";
import cnc from "../../img/laser/msf1561atc.jpg";
import cncHero from "../../img/laser/cnc-milling-hero.webp";
import bending from "../../img/laser/gibka.jpg";
import bendingHero from "../../img/laser/metal-bending-hero.webp";
import welding from "../../img/laser/argonodugovaya-svarka-tig.jpg";
import weldingHero from "../../img/laser/tig-welding-hero.webp";
import { pageMetadata } from "../../../lib/seo";

export const serviceSlugs = ["lazerna-porizka-metalu-poltava", "frezerna-porizka-chpu", "gnuttya-rubka-valcyuvannya", "zvaryuvannya"];
const photos = { [serviceSlugs[0]]: laser, [serviceSlugs[1]]: cnc, [serviceSlugs[2]]: bending, [serviceSlugs[3]]: welding };
const heroPhotos = {
  [serviceSlugs[0]]: { image: laserHero, position: "center 80%" },
  [serviceSlugs[1]]: { image: cncHero, fit: "cover", position: "center 72%" },
  [serviceSlugs[2]]: { image: bendingHero, position: "center 48%" },
  [serviceSlugs[3]]: { image: weldingHero, position: "center 35%" },
};

export function serviceGuide(slug, lng) { return guides[slug][lng] || guides[slug].en; }
export function serviceCopy(lng) { return translations[lng] || translations.en; }
export function getService(slug, lng) {
  if (!data[slug]) return null;
  const c = serviceCopy(lng);
  const record = data[slug][lng] || data[slug].en;
  const text = editorial[slug][lng] || editorial[slug].en;
  const heroPhoto = heroPhotos[slug];
  const fit = slug === "frezerna-porizka-chpu" ? "contain" : "cover";
  const materials = (record.materials?.rows || record.specs.mats).map(([name, value]) => ({ name, value }));
  return {
    ...record, ...text, guide: serviceGuide(slug, lng), slug, image: photos[slug], fit, materials,
    heroImage: heroPhoto?.image ?? photos[slug],
    heroFit: heroPhoto?.fit ?? fit,
    heroPosition: heroPhoto?.position,
    materialHeading: record.materials?.title || c.materials, materialNote: record.materials?.note,
    why: record.why.items.map((item, index, items) => index === items.length - 1 ? c.quoteTime : item),
    questions: [...text.faq, ...c.commonFaq],
  };
}
export function allServices(lng) { return serviceSlugs.map(slug => getService(slug, lng)); }
export function quoteOptions(lng) {
  return allServices(lng).map(service => ({ slug: service.slug, name: service.name, materials: service.materials.map(item => item.name) }));
}
export function serviceMetadata(lng, slug) {
  const service = getService(slug, lng);
  return pageMetadata(lng, `/services/${slug}`, {
    title: service.metaTitle, description: service.description, images: [service.heroImage.src],
  });
}
export function hubMetadata(lng) {
  const c = serviceCopy(lng);
  return pageMetadata(lng, "/services", { title: `${c.hubHeading} | INSORTEX`, description: c.hubDescription, images: [laser.src] });
}
