import data from "./services.json";
import editorial from "./editorial.json";
import translations from "./copy.json";
import guides from "./guides.json";
import laser from "../../img/laser/laser-cutting-hero.webp";
import cnc from "../../img/laser/cnc-milling-hero.webp";
import bending from "../../img/laser/metal-bending-hero.webp";
import welding from "../../img/laser/tig-welding-hero.webp";
import { pageMetadata } from "../../../lib/seo";

const photos = {
  "lazerna-porizka-metalu-poltava": { image: laser, imagePosition: "center 80%" },
  "frezerna-porizka-chpu": { image: cnc, imagePosition: "center 72%" },
  "gnuttya-rubka-valcyuvannya": { image: bending, imagePosition: "center 48%" },
  "zvaryuvannya": { image: welding, imagePosition: "center 35%" },
};
export const serviceSlugs = Object.keys(photos);

export function serviceGuide(slug, lng) { return guides[slug][lng] || guides[slug].en; }
export function serviceCopy(lng) { return translations[lng] || translations.en; }
export function getService(slug, lng) {
  if (!data[slug]) return null;
  const c = serviceCopy(lng);
  const record = data[slug][lng] || data[slug].en;
  const text = editorial[slug][lng] || editorial[slug].en;
  const materials = (record.materials?.rows || record.specs.mats).map(([name, value]) => ({ name, value }));
  return {
    ...record, ...text, ...photos[slug], guide: serviceGuide(slug, lng), slug, materials,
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
    title: service.metaTitle, description: service.description, images: [service.image.src],
  });
}
export function hubMetadata(lng) {
  const c = serviceCopy(lng);
  return pageMetadata(lng, "/services", { title: `${c.hubHeading} | INSORTEX`, description: c.hubDescription, images: [laser.src] });
}
