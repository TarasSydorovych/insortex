const translations = {
  ua: {
    catalogLoading: "Завантажуємо каталог…",
    catalogError: "Каталог тимчасово недоступний. Спробуйте ще раз.",
    heading: ["Обладнання для сортування", "та переробки харчової продукції"],
    lead: "Проєктуємо, виготовляємо та впроваджуємо технологічні рішення для вашого виробництва.",
    catalog: "Переглянути продукцію", categoriesLabel: "Категорії обладнання", search: "Пошук обладнання", placeholder: "Пошук обладнання, наприклад мийка для ягід", find: "Знайти", suggestions: "Підказки пошуку", noSuggestions: "За цією назвою нічого не знайдено.", found: "Знайдено позицій:", results: "Результати пошуку", close: "Закрити", empty: "Обладнання за цим запитом не знайдено.", allCatalog: "Увесь каталог", pause: "Призупинити відео", play: "Відтворити відео", team: "Команда Insortex", certificates: "Сертифікати Insortex", map: "Карта країн, де працює обладнання Insortex", customerLogos: "Логотипи клієнтів", customerLogo: "Логотип клієнта Insortex",
  },
  en: {
    catalogLoading: "Loading the catalogue…",
    catalogError: "The catalogue is temporarily unavailable. Please try again.",
    heading: ["Equipment for sorting", "and processing food products"],
    lead: "We design, manufacture and implement technological solutions for your production.",
    catalog: "View equipment", categoriesLabel: "Equipment categories", search: "Search equipment", placeholder: "Search equipment, for example a berry washer", find: "Search", suggestions: "Search suggestions", noSuggestions: "No equipment matches this name.", found: "Items found:", results: "Search results", close: "Close", empty: "No equipment matches your search.", allCatalog: "Full catalogue", pause: "Pause video", play: "Play video", team: "Insortex team", certificates: "Insortex certificates", map: "Countries where Insortex equipment operates", customerLogos: "Customer logos", customerLogo: "Insortex customer logo",
  },
  pl: {
    catalogLoading: "Wczytywanie katalogu…",
    catalogError: "Katalog jest chwilowo niedostępny. Spróbuj ponownie.",
    heading: ["Urządzenia do sortowania", "i przetwarzania żywności"],
    lead: "Projektujemy, produkujemy i wdrażamy rozwiązania technologiczne dla Twojego zakładu.",
    catalog: "Zobacz urządzenia", categoriesLabel: "Kategorie urządzeń", search: "Szukaj urządzeń", placeholder: "Szukaj urządzeń, np. myjki do owoców jagodowych", find: "Szukaj", suggestions: "Podpowiedzi wyszukiwania", noSuggestions: "Nie znaleziono urządzeń o tej nazwie.", found: "Znalezione pozycje:", results: "Wyniki wyszukiwania", close: "Zamknij", empty: "Nie znaleziono urządzeń dla tego zapytania.", allCatalog: "Cały katalog", pause: "Wstrzymaj wideo", play: "Odtwórz wideo", team: "Zespół Insortex", certificates: "Certyfikaty Insortex", map: "Kraje, w których pracują urządzenia Insortex", customerLogos: "Logotypy klientów", customerLogo: "Logo klienta Insortex",
  },
  ru: {
    catalogLoading: "Загружаем каталог…",
    catalogError: "Каталог временно недоступен. Попробуйте ещё раз.",
    heading: ["Оборудование для сортировки", "и переработки пищевой продукции"],
    lead: "Проектируем, производим и внедряем технологические решения для вашего производства.",
    catalog: "Посмотреть продукцию", categoriesLabel: "Категории оборудования", search: "Поиск оборудования", placeholder: "Поиск оборудования, например мойка для ягод", find: "Найти", suggestions: "Подсказки поиска", noSuggestions: "По этому названию ничего не найдено.", found: "Найдено позиций:", results: "Результаты поиска", close: "Закрыть", empty: "Оборудование по этому запросу не найдено.", allCatalog: "Весь каталог", pause: "Приостановить видео", play: "Воспроизвести видео", team: "Команда Insortex", certificates: "Сертификаты Insortex", map: "Карта стран, где работает оборудование Insortex", customerLogos: "Логотипы клиентов", customerLogo: "Логотип клиента Insortex",
  },
};

export default function homeCopy(lng) { return translations[lng] || translations.en; }
