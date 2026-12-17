import { LuBriefcase, LuFileText, LuLayers, LuPackage } from "react-icons/lu";

export const sections = [
  {
    href: "/admin/categories",
    title: "Категорії",
    createLabel: "Додати категорію",
    backLabel: "До категорій",
    description: "Назви, підкатегорії та описи розділів каталогу.",
    icon: LuLayers,
  },
  {
    href: "/admin/products",
    title: "Товари",
    createLabel: "Додати товар",
    backLabel: "До товарів",
    description: "Картки обладнання, характеристики та фотографії.",
    icon: LuPackage,
  },
  {
    href: "/admin/works",
    title: "Наші роботи",
    createLabel: "Додати роботу",
    backLabel: "До списку робіт",
    description: "Описи та галереї реалізованих проєктів.",
    icon: LuBriefcase,
  },
  {
    href: "/admin/blog",
    title: "Блог",
    createLabel: "Додати статтю",
    backLabel: "До статей",
    description: "Статті та новини компанії.",
    icon: LuFileText,
  },
];
