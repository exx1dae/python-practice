import { SETTING_IDS, type Setting } from "../types";

export const SETTINGS_ITEMS: Setting[] = [
  {
    id: SETTING_IDS.SUMMATIZATION,
    title: "Суммаризация",
    description: "Выделяет ключевые предложения по TF-IDF",
  },
  {
    id: SETTING_IDS.STATISTICS,
    title: "Статистика",
    description: "Рассчитывает индекс удобочитаемости",
  },
  {
    id: SETTING_IDS.FIX,
    title: "Исправление опечаток",
    description: "Использует pyspellchecker с кастомным словарем студенческой лексики",
  },
  {
    id: SETTING_IDS.MINIMIZE,
    title: "Упрощение",
    description: "Заменяет академические термины на бытовые аналоги",
  },
];
