import { berryCategory, berryEquipment, inspectionConveyors } from "../../../../lib/berryCatalog";

const equipment = {
  ...berryEquipment,
  boxWasher: "6724c4b334ca0556e4ce923f",
  wasteLine: "6729f6b7ced3f55ef81dc948",
  garlicCloveGrader: "672dc32225735a2fb3e3a91a",
  vegetableDrumWasher: "672dcd6125735a2fb3e3aac1",
  mushroomLine: "672e0442594fc61eeaf87bf8",
  vegetableBrushWasher: "672e0c8e594fc61eeaf87e91",
  parcelConveyor: "672e43f7594fc61eeaf89603",
  wasteAndLeavesLine: "673c5a190da4bc413f2807fb",
  pumpkinSeedDryer: "673c64da0da4bc413f2809c4",
  mixer: "673c79e50da4bc413f281311",
  vegetableCrusher: "673c98e40da4bc413f281d36",
  meatMarinator: "673ca4a70da4bc413f28254e",
  walnutDryer: "673cb52b0da4bc413f282d8d",
  walnutGrader: "673cb65c0da4bc413f282fa0",
  snailGrader: "673cb72e0da4bc413f2831b5",
  blancher: "673cb8880da4bc413f2833d0",
  elevatorBuckets: "673cbcd30da4bc413f284079",
  meatTables: "673cbdc30da4bc413f28429c",
  containerConveyor: "6aead990f685fc3442b032b8",
  bayLeafLine: "6aec59ddf685fc3442b3763f",
  poultryScalder: "6aecccd8f685fc3442b51acb",
  vegetableBlancher: "6af1e01cf685fc3442bee4af",
  bagInBoxFiller: "6af49f27f685fc3442c37e06",
  beltGrader: "6afd6ffb56a6aeb864ec06f2",
};

const produceWashingProject = "67c2023a61558741e29db416";
const bakeryTransportProject = "67c1fdc561558741e29db2f8";
const leafCleaningProject = "673f5176b271561fafc018de";

export const equipmentCategories = [
  {
    ...berryCategory,
    id: "berries",
    names: {
      ua: "Обладнання для переробки ягід",
      en: "Berry processing equipment",
      pl: "Maszyny do przetwórstwa owoców jagodowych",
      ru: "Оборудование для переработки ягод",
    },
  },
  {
    id: "vegetables",
    names: {
      ua: "Обладнання для овочів та грибів",
      en: "Vegetable and mushroom processing equipment",
      pl: "Urządzenia do przetwarzania warzyw i grzybów",
      ru: "Оборудование для овощей и грибов",
    },
    slugs: {
      ua: "obladnannya-dlya-ovochiv-ta-hrybiv",
      en: "vegetable-and-mushroom-processing-equipment",
      pl: "maszyny-do-przetworstwa-warzyw-i-grzybow",
      ru: "oborudovanie-dlya-ovoshchey-i-gribov",
    },
    image: "/static/home-refresh/vegetables-v2.jpg",
    groups: [
      {
        names: {
          ua: "Обладнання для овочів",
          en: "Vegetable processing equipment",
          pl: "Urządzenia do przetwarzania warzyw",
          ru: "Оборудование для овощей",
        },
        slugs: { ua: "ovochi", en: "vegetables", pl: "warzywa", ru: "ovoshchi" },
        productIds: [
          equipment.bubbleWasher, ...inspectionConveyors, equipment.binTipper,
          equipment.blancher, equipment.vegetableBlancher, equipment.vegetableDrumWasher,
          equipment.vegetableBrushWasher, equipment.garlicCloveGrader, equipment.vegetableCrusher,
          equipment.pulpingMachine, equipment.mixer,
        ],
        caseIds: [produceWashingProject],
      },
      {
        names: {
          ua: "Обладнання для грибів",
          en: "Mushroom processing equipment",
          pl: "Urządzenia do przetwarzania grzybów",
          ru: "Оборудование для грибов",
        },
        slugs: { ua: "hryby", en: "mushrooms", pl: "grzyby", ru: "griby" },
        productIds: [
          equipment.bubbleWasher, ...inspectionConveyors, equipment.strawberryBrushWasher,
          equipment.mushroomLine, equipment.beltGrader,
        ],
      },
    ],
  },
  {
    id: "fruit",
    names: {
      ua: "Обладнання для фруктів",
      en: "Fruit processing equipment",
      pl: "Urządzenia do przetwarzania owoców",
      ru: "Оборудование для фруктов",
    },
    slugs: {
      ua: "obladnannya-dlya-fruktiv",
      en: "fruit-processing-equipment",
      pl: "maszyny-do-przetworstwa-owocow",
      ru: "oborudovanie-dlya-fruktov",
    },
    image: "/static/home-refresh/fruit-v2.jpg",
    productIds: [
      equipment.binTipper, equipment.bubbleWasher, equipment.inclinedConveyor,
      equipment.pulpingMachine, ...inspectionConveyors, equipment.bagInBoxFiller,
    ],
    caseIds: [produceWashingProject],
  },
  {
    id: "food",
    names: {
      ua: "Обладнання для харчових продуктів",
      en: "Food processing equipment",
      pl: "Urządzenia do przetwarzania żywności",
      ru: "Оборудование для пищевых продуктов",
    },
    slugs: {
      ua: "obladnannya-dlya-kharchovykh-produktiv",
      en: "food-processing-equipment",
      pl: "maszyny-do-przetworstwa-zywnosci",
      ru: "oborudovanie-dlya-pishchevykh-produktov",
    },
    image: "/static/home-refresh/food-products.webp",
    productIds: [equipment.containerConveyor],
    groups: [
      {
        names: {
          ua: "Обладнання для спецій",
          en: "Spice processing equipment",
          pl: "Urządzenia do przetwarzania przypraw",
          ru: "Оборудование для специй",
        },
        slugs: { ua: "spetsiyi", en: "spices", pl: "przyprawy", ru: "spetsii" },
        productIds: [equipment.bayLeafLine],
      },
      {
        names: {
          ua: "Обладнання для молочної продукції",
          en: "Dairy processing equipment",
          pl: "Urządzenia do przetwórstwa mlecznego",
          ru: "Оборудование для молочной продукции",
        },
        slugs: { ua: "molochna-produktsiya", en: "dairy", pl: "nabial", ru: "molochnaya-produktsiya" },
      },
      {
        names: {
          ua: "Виробництво хліба",
          en: "Bakery equipment",
          pl: "Urządzenia piekarnicze",
          ru: "Производство хлеба",
        },
        slugs: { ua: "vyrobnytstvo-khliba", en: "bakery", pl: "piekarnictwo", ru: "proizvodstvo-khleba" },
        productIds: [equipment.boxWasher],
        caseIds: [bakeryTransportProject],
      },
    ],
  },
  {
    id: "meat",
    names: {
      ua: "Обладнання для м’яса та риби",
      en: "Meat and fish processing equipment",
      pl: "Urządzenia do przetwarzania mięsa i ryb",
      ru: "Оборудование для мяса и рыбы",
    },
    slugs: {
      ua: "obladnannya-dlya-myasa-ta-ryby",
      en: "meat-and-fish-processing-equipment",
      pl: "maszyny-do-przetworstwa-miesa-i-ryb",
      ru: "oborudovanie-dlya-myasa-i-ryby",
    },
    image: "/static/home-refresh/meat-and-fish.webp",
    productIds: [equipment.poultryScalder, equipment.meatMarinator, equipment.meatTables, equipment.boxWasher],
  },
  {
    id: "snails",
    names: {
      ua: "Обладнання для равликів",
      en: "Snail processing equipment",
      pl: "Urządzenia do przetwarzania ślimaków",
      ru: "Оборудование для улиток",
    },
    slugs: {
      ua: "obladnannya-dlya-ravlykiv",
      en: "snail-processing-equipment",
      pl: "maszyny-do-przetworstwa-slimakow",
      ru: "oborudovanie-dlya-ulitok",
    },
    image: "/static/home-refresh/snail-processing.webp",
    productIds: [equipment.snailGrader, equipment.bubbleWasher, ...inspectionConveyors],
  },
  {
    id: "nuts",
    names: {
      ua: "Обладнання для горіхів",
      en: "Nut processing equipment",
      pl: "Urządzenia do przetwarzania orzechów",
      ru: "Оборудование для орехов",
    },
    slugs: {
      ua: "obladnannya-dlya-horikhiv",
      en: "nut-processing-equipment",
      pl: "maszyny-do-przetworstwa-orzechow",
      ru: "oborudovanie-dlya-orekhov",
    },
    image: "/static/home-refresh/nut-processing.webp",
    productIds: [equipment.walnutGrader, ...inspectionConveyors, equipment.walnutDryer],
  },
  {
    id: "seeds",
    names: {
      ua: "Обладнання для насіння та зерна",
      en: "Seed and grain equipment",
      pl: "Urządzenia do nasion i ziarna",
      ru: "Оборудование для семян и зерна",
    },
    slugs: {
      ua: "obladnannya-dlya-nasinnya-ta-zerna",
      en: "seed-and-grain-equipment",
      pl: "maszyny-do-nasion-i-ziarna",
      ru: "oborudovanie-dlya-semyan-i-zerna",
    },
    image: "/static/home-refresh/seeds-and-grain.webp",
    productIds: [equipment.inclinedConveyor, equipment.pumpkinSeedDryer, ...inspectionConveyors, equipment.beltDoser],
  },
  {
    id: "waste",
    names: {
      ua: "Сміттєсортувальні лінії",
      en: "Waste sorting lines",
      pl: "Linie sortowania odpadów",
      ru: "Линии сортировки отходов",
    },
    slugs: {
      ua: "smittiesortuvalni-liniyi",
      en: "waste-sorting-lines",
      pl: "linie-sortowania-odpadow",
      ru: "linii-sortirovki-otkhodov",
    },
    image: "/static/home-refresh/waste-sorting.webp",
    productIds: [equipment.wasteLine, equipment.wasteAndLeavesLine],
    caseIds: [leafCleaningProject],
  },
  {
    id: "leisure",
    names: {
      ua: "Територія відпочинку",
      en: "Outdoor leisure",
      pl: "Strefa wypoczynku",
      ru: "Территория отдыха",
    },
    slugs: { ua: "terytoriya-vidpochynku", en: "outdoor-leisure", pl: "strefa-wypoczynku", ru: "territoriya-otdykha" },
    image: "/static/home-refresh/outdoor-leisure.webp",
  },
  {
    id: "components",
    names: { ua: "Комплектуючі", en: "Components", pl: "Komponenty", ru: "Комплектующие" },
    slugs: { ua: "komplektuyuchi", en: "components", pl: "komponenty", ru: "komplektuyushchie" },
    image: "/static/home-refresh/components-v2.jpg",
    productIds: [equipment.elevatorBuckets],
  },
  {
    id: "conveyors",
    names: {
      ua: "Транспортери та рольганги",
      en: "Conveyors and roller conveyors",
      pl: "Przenośniki taśmowe i rolkowe",
      ru: "Транспортёры и рольганги",
    },
    slugs: {
      ua: "transportery-ta-rolhanhy",
      en: "conveyors-and-roller-conveyors",
      pl: "przenosniki-tasmowe-i-rolkowe",
      ru: "transportery-i-rolgangi",
    },
    image: "/static/home-refresh/conveyors.webp",
    productIds: [equipment.parcelConveyor, equipment.containerConveyor],
    caseIds: [bakeryTransportProject],
  },
];

export function equipmentCategoryForSlug(lng, slug) {
  return equipmentCategories.find(category => category.slugs[lng] === slug);
}

export function equipmentCategoryPath(lng, category, group) {
  const root = `/catalog/${category.slugs[lng]}`;
  return group ? `${root}/${group.slugs[lng]}` : root;
}

export function equipmentCategoryPaths(category, group) {
  return Object.fromEntries(Object.keys(category.slugs).map(lng => [
    lng, `/${lng}${equipmentCategoryPath(lng, category, group)}`,
  ]));
}

export function equipmentProductIds(category) {
  return [...new Set([
    ...(category.productIds ?? []),
    ...(category.groups ?? []).flatMap(group => group.productIds ?? []),
  ])];
}

export function equipmentProjectIds(category) {
  return [...new Set([
    ...(category.caseIds ?? []),
    ...(category.groups ?? []).flatMap(group => group.caseIds ?? []),
  ])];
}

export function equipmentCategoryHasContent(category, products, works) {
  const productIds = equipmentProductIds(category);
  const caseIds = equipmentProjectIds(category);
  return products.some(product => productIds.includes(String(product._id))) ||
    works.some(project => caseIds.includes(String(project._id)));
}
