import type { Master } from "../../types";

export const districts = ["Все районы", "Центр", "Эжва", "Орбита", "Тентюково"];
export const allStyleTags = ["минимализм", "френч", "тонкие линии", "наращивание", "дизайн", "однотон"];

// Фотографии работ подобраны отдельно от портретов мастеров.
// Пользовательские Pinterest-ссылки сохранены как реальные изображения портфолио.
const portfolioImages = {
  // Алина Петрова
  pin1: "https://i.pinimg.com/736x/94/73/de/9473de4367a6cd6d994a6326a5d23b2a.jpg",
  pin2: "https://i.pinimg.com/736x/de/d8/83/ded883fcd83aba3f7819d0d5888d53cd.jpg",
  pin3: "https://i.pinimg.com/736x/a2/66/ba/a266ba43d9a016a5ebd68902819290e2.jpg",

  // Мария Соколова
  pin4: "https://i.pinimg.com/1200x/a2/a7/04/a2a704e26e8e9f9683fabfc46614e005.jpg",
  pin5: "https://i.pinimg.com/736x/07/3b/60/073b6034001114774e3e58f6e27d4051.jpg",
};

const extraPortfolioImages = [
  // Мария Соколова
  "https://i.pinimg.com/1200x/1a/44/8b/1a448b8aed12e475a27e0339db8003cb.jpg",

  // Виктория Ким
  "https://i.pinimg.com/736x/79/15/8d/79158d1deff15026e2a09158b3e247cf.jpg",
  "https://i.pinimg.com/736x/1e/3f/15/1e3f15e8977006e09dafd4bfd9171aec.jpg",
  "https://i.pinimg.com/736x/9c/51/9c/9c519ce65a34d81b90972ba1486f97dd.jpg",

  // Полина Егорова
  "https://i.pinimg.com/736x/c5/7c/3c/c57c3c8f7b0380e046e1d230ebdcb3ed.jpg",
  "https://i.pinimg.com/736x/ef/ec/87/efec87123bbbf92c4a97bf6c5ffcedec.jpg",
  "https://i.pinimg.com/736x/f0/45/7c/f0457c5bc07d749ffefa1505e3f542f7.jpg",
];

export const masters: Master[] = [
  {
    id: "m1", name: "Алина Петрова", district: "Центр", styleTags: ["минимализм", "тонкие линии"],
    avatar: "https://i.pinimg.com/736x/f4/7c/46/f47c46f36b3b2c655777b6ead01f31ec.jpg",
    status: "unavailable", rating: 4.9, reviewCount: 84,
    bio: "Делаю аккуратный маникюр в спокойной эстетике. Люблю чистую форму, нюд и тонкие детали.",
    services: [
      { masterId: "m1", id: "s1", name: "Маникюр + гель-лак", price: 1200, durationMin: 90 },
      { masterId: "m1", id: "s2", name: "Коррекция + покрытие", price: 1600, durationMin: 120 },
    ],
    portfolio: [
      { id: "p1", image: portfolioImages.pin1, caption: "Нюдовый минимализм" },
      { id: "p2", image: portfolioImages.pin2, caption: "Тонкая линия" },
      { id: "p3", image: portfolioImages.pin3, caption: "Молочный оттенок" },
    ],
    reviews: [{ id: "r1", author: "Оля", rating: 5, text: "Очень аккуратно, форма идеальная. Всё держалось почти месяц." }], availableSlots: [],
  },
  {
    id: "m2", name: "Мария Соколова", district: "Центр", styleTags: ["френч", "тонкие линии"],
    avatar: "https://i.pinimg.com/736x/71/8a/06/718a06d99408e8042b28dff6f37a28bc.jpg",
    status: "active", rating: 5.0, reviewCount: 126,
    bio: "Специализируюсь на классическом френче и аккуратных дизайнах. Работаю бережно и без спешки.",
    services: [
      { masterId: "m2", id: "s3", name: "Маникюр + гель-лак", price: 1300, durationMin: 90 },
      { masterId: "m2", id: "s4", name: "Французский маникюр", price: 1500, durationMin: 100 },
    ],
    portfolio: [
      { id: "p4", image: portfolioImages.pin4, caption: "Классический френч" },
      { id: "p5", image: portfolioImages.pin5, caption: "Нюд + блеск" },
      { id: "p6", image: extraPortfolioImages[0], caption: "Молочная база" },
    ],
    reviews: [
      { id: "r2", author: "Настя", rating: 5, text: "Френч очень тонкий и аккуратный. Вернусь ещё." },
      { id: "r3", author: "Юля", rating: 5, text: "Приятная атмосфера и очень красивый результат." },
    ], availableSlots: ["24 сен, 14:00", "24 сен, 16:30", "25 сен, 11:00", "25 сен, 15:30"],
  },
  {
    id: "m3", name: "Виктория Ким", district: "Эжва", styleTags: ["дизайн", "наращивание"],
    avatar: "https://i.pinimg.com/736x/38/5d/bf/385dbffd4965578fc7759e03e8175672.jpg",
    status: "active", rating: 4.8, reviewCount: 73,
    bio: "Люблю выразительный дизайн, необычные фактуры и красивую форму. Можно прийти со своей идеей.",
    services: [
      { masterId: "m3", id: "s5", name: "Наращивание", price: 2000, durationMin: 150 },
      { masterId: "m3", id: "s6", name: "Дизайн", price: 150, durationMin: 15 },
    ],
    portfolio: [
      { id: "p7", image: extraPortfolioImages[1], caption: "Акцентный дизайн" },
      { id: "p8", image: extraPortfolioImages[2], caption: "Длина + форма" },
      { id: "p9", image: extraPortfolioImages[3], caption: "Объёмные детали" },
    ],
    reviews: [{ id: "r4", author: "Диана", rating: 5, text: "Работы просто произведение искусства. Очень понравилось." }], availableSlots: ["23 сен, 10:00", "26 сен, 13:00", "27 сен, 17:00"],
  },
  {
    id: "m4", name: "Полина Егорова", district: "Орбита", styleTags: ["однотон", "минимализм"],
    avatar: "https://i.pinimg.com/736x/3a/1b/4d/3a1b4d5270981f9b06d9d76ef3bd0356.jpg",
    status: "active", rating: 4.9, reviewCount: 58,
    bio: "Быстрые записи, чистый маникюр и спокойные оттенки. Идеально, если хочется красиво без лишнего.",
    services: [
      { masterId: "m4", id: "s7", name: "Экспресс-покрытие", price: 900, durationMin: 50 },
      { masterId: "m4", id: "s8", name: "Маникюр + покрытие", price: 1400, durationMin: 90 },
    ],
    portfolio: [
      { id: "p10", image: extraPortfolioImages[4], caption: "Однотонное покрытие" },
      { id: "p11", image: extraPortfolioImages[5], caption: "Пастельный минимализм" },
      { id: "p12", image: extraPortfolioImages[6], caption: "Нюд" },
    ],
    reviews: [{ id: "r5", author: "Света", rating: 5, text: "Успела перед работой, всё очень аккуратно и быстро." }], availableSlots: ["23 сен, 18:00", "24 сен, 19:00", "26 сен, 12:30"],
  },
];

export function findSimilarMasters(master: Master, all: Master[]): Master[] {
  return all
    .filter((m) => m.id !== master.id && m.status === "active")
    .map((m) => ({ master: m, overlap: m.styleTags.filter((t) => master.styleTags.includes(t)).length }))
    .filter((entry) => entry.overlap > 0)
    .sort((a, b) => b.overlap - a.overlap)
    .map((entry) => entry.master);
}
