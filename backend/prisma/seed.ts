import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client.js";

const prisma = new PrismaClient();
const users = [
  { id: "u1", email: "admin@example.com" },
  { id: "u2", email: "user@example.com" },
];

const masters = [
  {
    id: "m1",
    name: "Алина Петрова",
    district: "Центр",
    avatar: "https://i.pinimg.com/736x/f4/7c/46/f47c46f36b3b2c655777b6ead01f31ec.jpg",
    status: "unavailable",
    rating: 4.9,
    reviewCount: 84,
    bio: "Делаю аккуратный маникюр в спокойной эстетике. Люблю чистую форму, нюд и тонкие детали.",
    styleTags: ["минимализм", "тонкие линии"],
    services: [
      { id: "s1", name: "Маникюр + гель-лак", price: 1200, durationMin: 90 },
      { id: "s2", name: "Коррекция + покрытие", price: 1600, durationMin: 120 },
    ],
    portfolio: [
      {
        id: "p1",
        image: "https://i.pinimg.com/1200x/08/1c/07/081c07696937809fdd15785c79c17d5b.jpg",
        caption: "Нюдовый минимализм",
      },
      {
        id: "p2",
        image: "https://i.pinimg.com/736x/11/6e/12/116e120f7819cd79d5b3f180c7482390.jpg",
        caption: "Тонкая линия",
      },
      {
        id: "p3",
        image: "https://i.pinimg.com/736x/b1/7d/da/b17dda45eb283e24fda6bfdd373abe9b.jpg",
        caption: "Молочный оттенок",
      },
    ],
    reviews: [
      {
        id: "r1",
        author: "Оля",
        rating: 5,
        text: "Очень аккуратно, форма идеальная. Всё держалось почти месяц.",
      },
    ],
    availableSlots: [],
  },
  {
    id: "m2",
    name: "Мария Соколова",
    district: "Центр",
    avatar: "https://i.pinimg.com/736x/71/8a/06/718a06d99408e8042b28dff6f37a28bc.jpg",
    status: "active",
    rating: 5.0,
    reviewCount: 126,
    bio: "Специализируюсь на классическом френче и аккуратных дизайнах. Работаю бережно и без спешки.",
    styleTags: ["френч", "тонкие линии"],
    services: [
      { id: "s3", name: "Маникюр + гель-лак", price: 1300, durationMin: 90 },
      { id: "s4", name: "Французский маникюр", price: 1500, durationMin: 100 },
    ],
    portfolio: [
      {
        id: "p4",
        image: "https://i.pinimg.com/736x/45/f0/25/45f0255a1c36ac9be214983c65a95729.jpg",
        caption: "Классический френч",
      },
      {
        id: "p5",
        image: "https://i.pinimg.com/1200x/53/04/8f/53048fc78005e60eb2d1560c7a857065.jpg",
        caption: "Нюд + блеск",
      },
      {
        id: "p6",
        image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=86",
        caption: "Молочная база",
      },
    ],
    reviews: [
      {
        id: "r2",
        author: "Настя",
        rating: 5,
        text: "Френч очень тонкий и аккуратный. Вернусь ещё.",
      },
      {
        id: "r3",
        author: "Юля",
        rating: 5,
        text: "Приятная атмосфера и очень красивый результат.",
      },
    ],
    availableSlots: [
      "2027-09-24T14:00:00",
      "2027-09-24T16:30:00",
      "2027-09-25T11:00:00",
      "2027-09-25T15:30:00",
    ],
  },
  {
    id: "m3",
    name: "Виктория Ким",
    district: "Эжва",
    avatar: "https://i.pinimg.com/736x/38/5d/bf/385dbffd4965578fc7759e03e8175672.jpg",
    status: "active",
    rating: 4.8,
    reviewCount: 73,
    bio: "Люблю выразительный дизайн, необычные фактуры и красивую форму. Можно прийти со своей идеей.",
    styleTags: ["дизайн", "наращивание"],
    services: [
      { id: "s5", name: "Наращивание", price: 2000, durationMin: 150 },
      { id: "s6", name: "Дизайн", price: 150, durationMin: 15 },
    ],
    portfolio: [
      {
        id: "p7",
        image: "https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=900&q=86",
        caption: "Акцентный дизайн",
      },
      {
        id: "p8",
        image: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=900&q=86",
        caption: "Длина + форма",
      },
      {
        id: "p9",
        image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=900&q=86",
        caption: "Объёмные детали",
      },
    ],
    reviews: [
      {
        id: "r4",
        author: "Диана",
        rating: 5,
        text: "Работы просто произведение искусства. Очень понравилось.",
      },
    ],
    availableSlots: [
      "2027-09-23T10:00:00",
      "2027-09-26T13:00:00",
      "2027-09-27T17:00:00",
    ],
  },
  {
    id: "m4",
    name: "Полина Егорова",
    district: "Орбита",
    avatar: "https://i.pinimg.com/736x/3a/1b/4d/3a1b4d5270981f9b06d9d76ef3bd0356.jpg",
    status: "active",
    rating: 4.9,
    reviewCount: 58,
    bio: "Быстрые записи, чистый маникюр и спокойные оттенки. Идеально, если хочется красиво без лишнего.",
    styleTags: ["однотон", "минимализм"],
    services: [
      { id: "s7", name: "Экспресс-покрытие", price: 900, durationMin: 50 },
      { id: "s8", name: "Маникюр + покрытие", price: 1400, durationMin: 90 },
    ],
    portfolio: [
      {
        id: "p10",
        image: "https://images.unsplash.com/photo-1607779097040-26e80aa78e9d?auto=format&fit=crop&w=900&q=86",
        caption: "Однотонное покрытие",
      },
      {
        id: "p11",
        image: "https://images.unsplash.com/photo-1599948128020-9a44505b0d9a?auto=format&fit=crop&w=900&q=86",
        caption: "Пастельный минимализм",
      },
      {
        id: "p12",
        image: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=900&q=86",
        caption: "Нюд",
      },
    ],
    reviews: [
      {
        id: "r5",
        author: "Света",
        rating: 5,
        text: "Успела перед работой, всё очень аккуратно и быстро.",
      },
    ],
    availableSlots: [
      "2027-09-23T18:00:00",
      "2027-09-24T19:00:00",
      "2027-09-26T12:30:00",
    ],
  },
];

async function main() {
  for (const user of users) {
    await prisma.user.upsert({
      where: { email: user.email },
      update: {
        id: user.id,
      },
      create: {
        id: user.id,
        email: user.email,
      },
    });
  }
  for (const master of masters) {
    await prisma.master.upsert({
      where: { id: master.id },
      update: {
        name: master.name,
        district: master.district,
        avatar: master.avatar,
        status: master.status,
        rating: master.rating,
        reviewCount: master.reviewCount,
        bio: master.bio,
      },
      create: {
        id: master.id,
        name: master.name,
        district: master.district,
        avatar: master.avatar,
        status: master.status,
        rating: master.rating,
        reviewCount: master.reviewCount,
        bio: master.bio,
      },
    });

    await prisma.masterStyleTag.deleteMany({
      where: { masterId: master.id },
    });
    await prisma.service.deleteMany({
      where: { masterId: master.id },
    });
    await prisma.portfolioItem.deleteMany({
      where: { masterId: master.id },
    });
    await prisma.review.deleteMany({
      where: { masterId: master.id },
    });
    await prisma.availableSlot.deleteMany({
      where: { masterId: master.id },
    });

    await prisma.masterStyleTag.createMany({
      data: master.styleTags.map((name) => ({
        name,
        masterId: master.id,
      })),
    });

    await prisma.service.createMany({
      data: master.services.map((service) => ({
        ...service,
        masterId: master.id,
      })),
    });

    await prisma.portfolioItem.createMany({
      data: master.portfolio.map((item) => ({
        ...item,
        masterId: master.id,
      })),
    });

    await prisma.review.createMany({
      data: master.reviews.map((review) => ({
        ...review,
        masterId: master.id,
      })),
    });

    await prisma.availableSlot.createMany({
      data: master.availableSlots.map((dateTime) => ({
        masterId: master.id,
        dateTime: new Date(`${dateTime}+03:00`),
      })),
    });
  }

  console.log("Каталог мастеров успешно загружен в PostgreSQL.");
}

main()
  .catch((error) => {
    console.error("Ошибка заполнения базы:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });