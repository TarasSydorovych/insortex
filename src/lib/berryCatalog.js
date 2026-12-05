// Product IDs keep these product selections independent of translated names and URLs.
const equipment = {
  raspberryScreen: "672cd62725735a2fb3e3a76f",
  cascadeScreen: "672e086c594fc61eeaf87d39",
  inspectionConveyor: "6724effc34ca0556e4ce968e",
  polyurethaneConveyor: "672e1c08594fc61eeaf88352",
  modularConveyor: "673c70c00da4bc413f280f2c",
  twoTierConveyor: "6af44224f685fc3442c2f107",
  metalDetectorConveyor: "672dff51594fc61eeaf8796a",
  autoRejectConveyor: "6aa3e00dfbfb9bdcdca97ac2",
  raspberryCrusher: "673cbeeb0da4bc413f2844c1",
  berryScrewFeeder: "672de21c594fc61eeaf8771c",
  inclinedConveyor: "6729f3b2ced3f55ef81dc8fd",
  raspberryVibrationPlatform: "6af1da98f685fc3442becc2b",
  blueberryLine: "6af1c7a3f685fc3442be9496",
  beltDoser: "6af464b6f685fc3442c32c6b",
  pulpingMachine: "6729ea86ced3f55ef81dc86f",
  vibratingWinnower: "672a4145ced3f55ef81dcfa0",
  binTipper: "672a040eced3f55ef81dcb95",
  stemSeparator: "6724c39a34ca0556e4ce8fe1",
  rotaryStemSeparator: "672a08c3ced3f55ef81dcc6b",
  seaBuckthornScreen: "6729ffbbced3f55ef81dcb2b",
  seaBuckthornGrader: "673c9db10da4bc413f282343",
  seaBuckthornLine: "6af4957cf685fc3442c36e81",
  rotatingDrumsSeparator: "672ddb9a594fc61eeaf875a9",
  conveyorWinnower: "6af1ee93f685fc3442bf0fa8",
  bilberryLine: "672e118c594fc61eeaf87fe4",
  bubbleWasher: "672e2d74594fc61eeaf88b11",
  strawberryBrushWasher: "672df298594fc61eeaf87839",
  dewateringConveyor: "672ca18525735a2fb3e3a6a1",
  strawberryGrader: "673c51350da4bc413f28046a",
  frozenSeaBuckthornLine: "672a11adced3f55ef81dce2a",
  clumpBreaker: "672dd254594fc61eeaf872f7",
  polishingMachine: "672e2665594fc61eeaf88655",
  seaBuckthornBranchSeparator: "673c76290da4bc413f281116",
  blueberryGrader: "6afd481156a6aeb864eac549",
};

export { equipment as berryEquipment };

export const inspectionConveyors = [
  equipment.inspectionConveyor,
  equipment.polyurethaneConveyor,
  equipment.modularConveyor,
  equipment.twoTierConveyor,
];

export const berryGroups = [
  {
    id: "raspberry",
    slugs: { ua: "malyna", en: "raspberries", pl: "maliny", ru: "malina" },
    productIds: [
      equipment.raspberryScreen,
      equipment.cascadeScreen,
      ...inspectionConveyors,
      equipment.metalDetectorConveyor,
      equipment.autoRejectConveyor,
      equipment.clumpBreaker,
      equipment.raspberryCrusher,
      equipment.berryScrewFeeder,
      equipment.raspberryVibrationPlatform,
      equipment.beltDoser,
    ],
  },
  {
    id: "blueberry",
    slugs: { ua: "lokhyna", en: "blueberries", pl: "borowki-amerykanskie", ru: "golubika" },
    productIds: [
      equipment.blueberryLine,
      equipment.blueberryGrader,
      equipment.beltDoser,
      ...inspectionConveyors,
      equipment.pulpingMachine,
    ],
  },
  {
    id: "seaBuckthorn",
    slugs: { ua: "oblipykha", en: "sea-buckthorn", pl: "rokitnik", ru: "oblepikha" },
    productIds: [
      equipment.binTipper,
      equipment.inclinedConveyor,
      equipment.seaBuckthornBranchSeparator,
      equipment.berryScrewFeeder,
      equipment.vibratingWinnower,
      equipment.stemSeparator,
      ...inspectionConveyors,
      equipment.seaBuckthornLine,
      equipment.rotaryStemSeparator,
      equipment.seaBuckthornScreen,
      equipment.beltDoser,
      equipment.metalDetectorConveyor,
      equipment.seaBuckthornGrader,
      equipment.frozenSeaBuckthornLine,
    ],
  },
  {
    id: "mixedBerries",
    slugs: { ua: "buzyna-chornytsya-zhuravlyna", en: "elderberries-bilberries-cranberries", pl: "czarny-bez-jagody-zurawina", ru: "buzina-chernika-klyukva" },
    productIds: [
      equipment.vibratingWinnower,
      equipment.binTipper,
      equipment.berryScrewFeeder,
      equipment.stemSeparator,
      equipment.rotaryStemSeparator,
      equipment.beltDoser,
      equipment.metalDetectorConveyor,
      equipment.rotatingDrumsSeparator,
      equipment.conveyorWinnower,
      equipment.bilberryLine,
      equipment.inspectionConveyor,
      equipment.modularConveyor,
    ],
    caseIds: ["673f5019b271561fafc017c0", "673cc1540da4bc413f2846f7"],
  },
  {
    id: "strawberry",
    slugs: { ua: "polunytsya", en: "strawberries", pl: "truskawki", ru: "klubnika" },
    productIds: [
      equipment.bubbleWasher,
      equipment.strawberryBrushWasher,
      equipment.dewateringConveyor,
      ...inspectionConveyors,
      equipment.strawberryGrader,
    ],
    caseIds: ["673f50c5b271561fafc018d7"],
  },
  {
    id: "cherry",
    slugs: { ua: "vyshnya", en: "sour-cherries", pl: "wisnie", ru: "vishnya" },
    productIds: [
      ...inspectionConveyors,
    ],
  },
];

export const berryCategory = {
  updatedAt: "2026-12-01",
  image: "/static/home-refresh/berries-v2.jpg",
  slugs: {
    ua: "obladnannya-dlya-pererobky-yahid",
    en: "berry-processing-equipment",
    pl: "maszyny-do-przetworstwa-owocow-jagodowych",
    ru: "oborudovanie-dlya-pererabotki-yagod",
  },
  productIds: [
    equipment.raspberryScreen,
    equipment.cascadeScreen,
    equipment.inspectionConveyor,
    equipment.polyurethaneConveyor,
    equipment.modularConveyor,
    equipment.twoTierConveyor,
    equipment.metalDetectorConveyor,
    equipment.autoRejectConveyor,
    equipment.raspberryCrusher,
    equipment.berryScrewFeeder,
    equipment.inclinedConveyor,
    equipment.raspberryVibrationPlatform,
    equipment.blueberryLine,
    equipment.blueberryGrader,
    equipment.beltDoser,
    equipment.pulpingMachine,
    equipment.vibratingWinnower,
    equipment.binTipper,
    equipment.stemSeparator,
    equipment.rotaryStemSeparator,
    equipment.seaBuckthornScreen,
    equipment.seaBuckthornGrader,
    equipment.seaBuckthornLine,
    equipment.rotatingDrumsSeparator,
    equipment.conveyorWinnower,
    equipment.bilberryLine,
    equipment.bubbleWasher,
    equipment.strawberryBrushWasher,
    equipment.dewateringConveyor,
    equipment.strawberryGrader,
    equipment.frozenSeaBuckthornLine,
    equipment.clumpBreaker,
    equipment.polishingMachine,
    equipment.seaBuckthornBranchSeparator,
  ],
  caseIds: berryGroups.flatMap(group => group.caseIds ?? []),
};

export function berryPath(lng, group) {
  const parent = "/catalog/" + berryCategory.slugs[lng];
  return group ? parent + "/" + group.slugs[lng] : parent;
}

export function berryPaths(group) {
  return Object.fromEntries(Object.keys(berryCategory.slugs).map(lng => [lng, "/" + lng + berryPath(lng, group)]));
}

export function berryProducts(products, group = berryCategory) {
  const byId = new Map(products.map(product => [String(product._id), product]));
  return group.productIds.flatMap(id => byId.has(id) ? [byId.get(id)] : []);
}
