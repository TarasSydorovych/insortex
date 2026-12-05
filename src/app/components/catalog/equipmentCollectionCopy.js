import berryCopy from "./berries/copy";

const translations = {
  ua: {
    groups: "Підкатегорії",
    equipment: "Обладнання",
    projects: "Реалізовані проєкти",
    contact: "Підберемо обладнання для вашого виробництва",
    contactPrompt: "Залишіть ім’я і телефон. Якщо завдання вже відоме, коротко вкажіть",
    contactDetails: "вид сировини, потрібну операцію та бажану продуктивність",
    empty: "Картки товарів готуються. Залиште заявку, щоб уточнити доступні варіанти.",
    comment: "Опишіть завдання",
    subject: "Запит на підбір обладнання",
    categories: {
      vegetables: {
        projects: "Реалізовані проєкти з переробки овочів",
        contactDetails: "вид овочів або грибів, потрібні етапи обробки та обсяг сировини за годину",
        groups: {
          vegetables: {
            summary: "Миття, інспекція, калібрування й бланшування овочів.",
            contactDetails: "вид овочів, їхній стан на вході, потрібну операцію та бажану продуктивність",
          },
          mushrooms: {
            summary: "Миття, інспекція, калібрування та маринування грибів.",
            contactDetails: "вид грибів, потрібні операції та плановий обсяг переробки",
          },
        },
      },
      fruit: {
        projects: "Реалізовані проєкти з переробки фруктів",
        contactDetails: "вид фруктів, потрібну операцію, бажану продуктивність і кінцевий продукт",
      },
      food: {
        projects: "Реалізовані проєкти для харчових виробництв",
        contactDetails: "вид продукту, потрібну операцію та бажану продуктивність",
        groups: {
          spices: {
            summary: "Очищення та сортування лаврового листа перед фасуванням.",
            contactDetails: "вид спецій, тип домішок і обсяг сировини за годину",
          },
          dairy: {
            summary: "Підбір обладнання для розтоплення й нарізання масла.",
            contactDetails: "вид молочного продукту, потрібну операцію та розмір партії",
          },
          bakery: {
            summary: "Транспортування тіста й хліба, миття виробничих ящиків.",
            projects: "Реалізовані проєкти для хлібопекарень",
            contactDetails: "вид виробів, потрібну операцію та обсяг продукції за годину",
          },
        },
      },
      meat: { contactDetails: "вид м’яса або риби, потрібну операцію та обсяг продукції за годину" },
      snails: { contactDetails: "розмір равликів, потрібні етапи обробки та обсяг партії" },
      nuts: { contactDetails: "вид горіхів, потрібну операцію та обсяг сировини за годину" },
      seeds: { contactDetails: "вид насіння або зерна, потрібну операцію та бажану продуктивність" },
      waste: {
        projects: "Реалізовані проєкти з підготовки вторсировини",
        contactDetails: "склад відходів, їхній обсяг за годину та фракції, які потрібно відокремити",
      },
      leisure: {
        contact: "Підберемо обладнання для зони відпочинку",
        contactDetails: "тип і розміри майданчика та потрібні вироби",
      },
      components: {
        contact: "Підберемо комплектуючі для вашого обладнання",
        contactDetails: "назву або модель обладнання, потрібну деталь, її розміри та кількість",
      },
      conveyors: {
        projects: "Реалізовані проєкти з транспортування продукції",
        contactDetails: "тип вантажу, відстань, перепад висот і обсяг продукції за годину",
      },
    },
  },
  en: {
    groups: "Subcategories",
    equipment: "Equipment",
    projects: "Completed projects",
    contact: "We’ll help you select equipment for your production line",
    contactPrompt: "Leave your name and phone number. If you know what you need, tell us",
    contactDetails: "what material you work with, the operation you need and your target throughput",
    empty: "Product listings are being prepared. Contact us to discuss available options.",
    comment: "Describe what you need",
    subject: "Equipment inquiry",
    categories: {
      vegetables: {
        projects: "Completed vegetable processing projects",
        contactDetails: "which vegetables or mushrooms you process, which steps you need and your hourly throughput",
        groups: {
          vegetables: {
            summary: "Vegetable washing, inspection, grading and blanching.",
            contactDetails: "which vegetables you process, their condition on arrival, the operation you need and your target throughput",
          },
          mushrooms: {
            summary: "Mushroom washing, inspection, grading and marinating.",
            contactDetails: "which mushrooms you process, which steps you need and your planned processing volume",
          },
        },
      },
      fruit: {
        projects: "Completed fruit processing projects",
        contactDetails: "which fruit you process, the operation you need, your target throughput and the product you want to make",
      },
      food: {
        projects: "Completed food production projects",
        contactDetails: "what product you make, the operation you need and your target throughput",
        groups: {
          spices: {
            summary: "Cleaning and sorting bay leaves before packing.",
            contactDetails: "which spices you process, what you need to remove during cleaning and your hourly throughput",
          },
          dairy: {
            summary: "Equipment selection for melting and cutting butter.",
            contactDetails: "which dairy product you work with, the operation you need and the batch size",
          },
          bakery: {
            summary: "Dough and bread handling and production crate washing.",
            projects: "Completed bakery projects",
            contactDetails: "what products you bake, the operation you need and your hourly output",
          },
        },
      },
      meat: { contactDetails: "which meat or fish you work with, the operation you need and your hourly throughput" },
      snails: { contactDetails: "the snail size, the processing steps you need and the batch size" },
      nuts: { contactDetails: "which nuts you process, the operation you need and your hourly throughput" },
      seeds: { contactDetails: "which seeds or grains you process, the operation you need and your target throughput" },
      waste: {
        projects: "Completed projects for preparing recyclable materials",
        contactDetails: "what the waste contains, the hourly volume and which fractions you need to separate",
      },
      leisure: {
        contact: "We’ll help you find equipment for your outdoor space",
        contactDetails: "the type and size of the site and the products you need",
      },
      components: {
        contact: "We’ll help you find parts for your equipment",
        contactDetails: "the equipment name or model, the part you need, its dimensions and the quantity",
      },
      conveyors: {
        projects: "Completed conveying projects",
        contactDetails: "what you need to move, the distance, any change in elevation and your hourly throughput",
      },
    },
  },
  pl: {
    groups: "Podkategorie",
    equipment: "Urządzenia",
    projects: "Zrealizowane projekty",
    contact: "Dobierzemy urządzenia do Twojej produkcji",
    contactPrompt: "Zostaw imię i numer telefonu. Jeśli znasz szczegóły zadania, podaj",
    contactDetails: "rodzaj surowca, potrzebną operację i oczekiwaną wydajność",
    empty: "Karty produktów są w przygotowaniu. Wyślij zapytanie, aby poznać dostępne opcje.",
    comment: "Opisz, czego potrzebujesz",
    subject: "Zapytanie o dobór urządzeń",
    categories: {
      vegetables: {
        projects: "Zrealizowane projekty przetwarzania warzyw",
        contactDetails: "rodzaj warzyw lub grzybów, potrzebne etapy przetwarzania i ilość surowca na godzinę",
        groups: {
          vegetables: {
            summary: "Mycie, inspekcja, kalibrowanie i blanszowanie warzyw.",
            contactDetails: "rodzaj i stan warzyw przed obróbką, potrzebną operację i oczekiwaną wydajność",
          },
          mushrooms: {
            summary: "Mycie, inspekcja, kalibrowanie i marynowanie grzybów.",
            contactDetails: "rodzaj grzybów, potrzebne etapy obróbki i planowaną ilość surowca",
          },
        },
      },
      fruit: {
        projects: "Zrealizowane projekty przetwarzania owoców",
        contactDetails: "rodzaj owoców, potrzebną operację, oczekiwaną wydajność i docelowy produkt",
      },
      food: {
        projects: "Zrealizowane projekty dla zakładów produkcji żywności",
        contactDetails: "rodzaj produktu, potrzebną operację i oczekiwaną wydajność",
        groups: {
          spices: {
            summary: "Czyszczenie i sortowanie liści laurowych przed pakowaniem.",
            contactDetails: "rodzaj przypraw, zanieczyszczenia do usunięcia i ilość surowca na godzinę",
          },
          dairy: {
            summary: "Dobór urządzeń do topienia i krojenia masła.",
            contactDetails: "rodzaj produktu mlecznego, potrzebną operację i wielkość partii",
          },
          bakery: {
            summary: "Transport ciasta i pieczywa oraz mycie skrzynek produkcyjnych.",
            projects: "Zrealizowane projekty dla piekarni",
            contactDetails: "rodzaj wyrobów, potrzebną operację i oczekiwaną wydajność",
          },
        },
      },
      meat: { contactDetails: "rodzaj mięsa lub ryb, potrzebną operację i ilość surowca na godzinę" },
      snails: { contactDetails: "rozmiar ślimaków, potrzebne etapy przetwarzania i wielkość partii" },
      nuts: { contactDetails: "rodzaj orzechów, potrzebną operację i ilość surowca na godzinę" },
      seeds: { contactDetails: "rodzaj nasion lub ziarna, potrzebną operację i oczekiwaną wydajność" },
      waste: {
        projects: "Zrealizowane projekty przygotowania surowców wtórnych",
        contactDetails: "skład odpadów, ich ilość na godzinę i frakcje do wydzielenia",
      },
      leisure: {
        contact: "Dobierzemy wyposażenie do strefy wypoczynku",
        contactDetails: "rodzaj i wymiary terenu oraz potrzebne wyposażenie",
      },
      components: {
        contact: "Dobierzemy części do Twojego urządzenia",
        contactDetails: "nazwę lub model urządzenia, potrzebną część, jej wymiary i liczbę sztuk",
      },
      conveyors: {
        projects: "Zrealizowane projekty transportu produktów",
        contactDetails: "rodzaj produktu, odległość transportu, różnicę wysokości i ilość produktu na godzinę",
      },
    },
  },
  ru: {
    groups: "Подкатегории",
    equipment: "Оборудование",
    projects: "Реализованные проекты",
    contact: "Подберём оборудование для вашего производства",
    contactPrompt: "Оставьте имя и номер телефона. Если задача уже известна, кратко укажите",
    contactDetails: "вид сырья, нужную операцию и желаемую производительность",
    empty: "Карточки товаров готовятся. Оставьте заявку, чтобы уточнить доступные варианты.",
    comment: "Опишите задачу",
    subject: "Запрос на подбор оборудования",
    categories: {
      vegetables: {
        projects: "Реализованные проекты по переработке овощей",
        contactDetails: "вид овощей или грибов, нужные этапы обработки и объём сырья в час",
        groups: {
          vegetables: {
            summary: "Мойка, инспекция, калибровка и бланширование овощей.",
            contactDetails: "вид и состояние овощей на входе, нужную операцию и желаемую производительность",
          },
          mushrooms: {
            summary: "Мойка, инспекция, калибровка и маринование грибов.",
            contactDetails: "вид грибов, нужные этапы обработки и планируемый объём переработки",
          },
        },
      },
      fruit: {
        projects: "Реализованные проекты по переработке фруктов",
        contactDetails: "вид фруктов, нужную операцию, желаемую производительность и конечный продукт",
      },
      food: {
        projects: "Реализованные проекты для пищевых производств",
        contactDetails: "вид продукции, нужную операцию и требуемую производительность",
        groups: {
          spices: {
            summary: "Очистка и сортировка лаврового листа перед фасовкой.",
            contactDetails: "вид специй, тип примесей и объём сырья в час",
          },
          dairy: {
            summary: "Подбор оборудования для растапливания и нарезки масла.",
            contactDetails: "вид молочного продукта, нужную операцию и размер партии",
          },
          bakery: {
            summary: "Транспортировка теста и хлеба, мойка производственных ящиков.",
            projects: "Реализованные проекты для хлебопекарен",
            contactDetails: "вид изделий, нужную операцию и объём продукции в час",
          },
        },
      },
      meat: { contactDetails: "вид мяса или рыбы, нужную операцию и объём продукции в час" },
      snails: { contactDetails: "размер улиток, нужные этапы обработки и размер партии" },
      nuts: { contactDetails: "вид орехов, нужную операцию и объём сырья в час" },
      seeds: { contactDetails: "вид семян или зерна, нужную операцию и желаемую производительность" },
      waste: {
        projects: "Реализованные проекты по подготовке вторсырья",
        contactDetails: "состав отходов, их объём в час и фракции, которые нужно отделить",
      },
      leisure: {
        contact: "Подберём оборудование для зоны отдыха",
        contactDetails: "тип и размеры площадки, а также перечень нужных изделий",
      },
      components: {
        contact: "Подберём комплектующие для вашего оборудования",
        contactDetails: "название или модель оборудования, нужную деталь, её размеры и количество",
      },
      conveyors: {
        projects: "Реализованные проекты по транспортировке продукции",
        contactDetails: "тип груза, расстояние, перепад высот и объём продукции в час",
      },
    },
  },
};

export default function equipmentCollectionCopy(lng, category, group) {
  const { categories, comment, subject, contactPrompt, contactDetails, ...labels } = translations[lng];
  const { form, contactLink, viewEquipment } = berryCopy[lng].labels;
  const categoryCopy = categories[category.id];
  const subcategories = categoryCopy?.groups ?? {};
  const groupCopy = subcategories[group?.slugs.en];
  const details = groupCopy?.contactDetails ?? categoryCopy?.contactDetails ?? contactDetails;
  return {
    ...labels,
    subcategories,
    projects: groupCopy?.projects ?? categoryCopy?.projects ?? labels.projects,
    contact: categoryCopy?.contact ?? labels.contact,
    contactDescription: `${contactPrompt} ${details}.`,
    contactLink,
    viewEquipment,
    form: { ...form, comment, subject },
  };
}
