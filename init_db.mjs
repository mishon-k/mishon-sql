/**
 * Создание SQLite-базы start.db со структурой room / thing.
 *
 * Как использовать:
 *   1. Нужен Node.js >= 22.5 (используется встроенный модуль node:sqlite,
 *      устанавливать пакеты не требуется).
 *   2. Запустить из каталога проекта: node init_db.mjs
 *   3. Результат: файл start.db рядом со скриптом, 5 комнат и 200 вещей.
 *
 * Скрипт идемпотентен: при повторном запуске таблицы очищаются и
 * заполняются заново, структура (CREATE TABLE IF NOT EXISTS) сохраняется.
 * Чтобы изменить тестовые данные, отредактируйте массив seedRooms ниже.
 */
import { DatabaseSync } from "node:sqlite";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const dbPath = join(__dirname, "start.db");

const schema = `
CREATE TABLE IF NOT EXISTS room (
    id   INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(50) NOT NULL
);

CREATE TABLE IF NOT EXISTS thing (
    id      INTEGER PRIMARY KEY AUTOINCREMENT,
    name    VARCHAR(100) NOT NULL,
    room_id INTEGER,
    FOREIGN KEY (room_id) REFERENCES room (id)
        ON DELETE SET NULL
        ON UPDATE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_thing_room_id ON thing (room_id);
`;

// Тестовые данные: 5 комнат по 40 вещей (всего 200 вещей).
const seedRooms = [
  {
    name: "Кухня",
    things: [
      "Чашка",
      "Блюдце",
      "Тарелка глубокая", // sdsdvdsdvsdvsd
      "Тарелка мелкая", // другое изменение
      "Ложка чайная",
      "Ложка столовая",
      "Вилка",
      "Нож столовый",
      "Нож кухонный",
      "Кастрюля",
      "Сковорода",
      "Чайник",
      "Кофейник",
      "Стакан",
      "Кружка",
      "Половник",
      "Шумовка",
      "Тёрка",
      "Миска",
      "Кувшин",
      "Сито",
      "Венчик",
      "Разделочная доска",
      "Скалка",
      "Кофемолка",
      "Тостер",
      "Блендер",
      "Миксер",
      "Мультиварка",
      "Пароварка",
      "Дуршлаг",
      "Контейнер для круп",
      "Сахарница",
      "Солонка",
      "Перечница",
      "Соусник",
      "Салфетница",
      "Поднос",
      "Кухонные весы",
      "Фартук",
    ],
  },
  {
    name: "Спальня",
    things: [
      "Кровать",
      "Матрас",
      "Подушка",
      "Одеяло",
      "Простыня",
      "Наволочка",
      "Пододеяльник",
      "Плед",
      "Покрывало",
      "Тумбочка",
      "Ночник",
      "Лампа",
      "Зеркало",
      "Шкаф",
      "Комод",
      "Пуф",
      "Тапочки",
      "Халат",
      "Полотенце",
      "Корзина для белья",
      "Вешалка",
      "Плечики",
      "Будильник",
      "Шторы",
      "Гардина",
      "Ковёр",
      "Коврик",
      "Стул",
      "Кресло",
      "Стол",
      "Ортопедическая подушка",
      "Пижама",
      "Ночная рубашка",
      "Шкатулка",
      "Светильник",
      "Обогреватель",
      "Вентилятор",
      "Увлажнитель воздуха",
      "Аромалампа",
      "Шерстяное одеяло",
    ],
  },
  {
    name: "Гостиная",
    things: [
      "Диван",
      "Кресло",
      "Журнальный столик",
      "Телевизор",
      "Тумба под телевизор",
      "Ковёр",
      "Торшер",
      "Люстра",
      "Полка",
      "Стеллаж",
      "Шкаф-витрина",
      "Пуф",
      "Камин",
      "Часы настенные",
      "Ваза",
      "Картина",
      "Статуэтка",
      "Свеча",
      "Подсвечник",
      "Пульт",
      "Аудиосистема",
      "Колонка",
      "Настольная игра",
      "Шахматы",
      "Книга",
      "Журнал",
      "Газета",
      "Плед",
      "Подушка декоративная",
      "Салфетка",
      "Скатерть",
      "Самовар",
      "Глобус",
      "Фотография",
      "Растение",
      "Горшок для цветов",
      "Лейка",
      "Подставка для цветов",
      "Кальян",
      "Корзина",
    ],
  },
  {
    name: "Ванная",
    things: [
      "Полотенце",
      "Зубная щётка",
      "Зубная паста",
      "Мыло",
      "Шампунь",
      "Кондиционер",
      "Гель для душа",
      "Мочалка",
      "Губка",
      "Фен",
      "Бритва",
      "Пена для бритья",
      "Крем",
      "Лосьон",
      "Расчёска",
      "Зеркало настенное",
      "Стакан для щёток",
      "Мыльница",
      "Дозатор для мыла",
      "Шапочка для душа",
      "Тапочки резиновые",
      "Коврик для ванной",
      "Штора для ванной",
      "Ванна",
      "Душевая кабина",
      "Смеситель",
      "Лейка душевая",
      "Унитаз",
      "Раковина",
      "Полка для ванной",
      "Корзина для мусора",
      "Ведро",
      "Швабра",
      "Ёршик",
      "Моющее средство",
      "Стиральная машина",
      "Сушилка для белья",
      "Термометр",
      "Влажные салфетки",
      "Махровый халат",
    ],
  },
  {
    name: "Кабинет",
    things: [
      "Письменный стол",
      "Компьютер",
      "Монитор",
      "Клавиатура",
      "Мышь",
      "Коврик для мыши",
      "Принтер",
      "Сканер",
      "Колонки",
      "Наушники",
      "Микрофон",
      "Веб-камера",
      "Лампа настольная",
      "Кресло офисное",
      "Стеллаж книжный",
      "Папка",
      "Тетрадь",
      "Ручка",
      "Карандаш",
      "Ластик",
      "Линейка",
      "Степлер",
      "Калькулятор",
      "Шредер",
      "Карта",
      "Пробковая доска",
      "Маркер",
      "Органайзер",
      "Сейф",
      "Корзина для бумаг",
      "Точилка",
      "Блокнот",
      "Скотч",
      "Клей",
      "Ножницы",
      "Лупа",
      "Настольный календарь",
      "Стакан для ручек",
      "Подставка для книг",
      "Удлинитель",
    ],
  },
];

const db = new DatabaseSync(dbPath);
try {
  db.exec("PRAGMA foreign_keys = ON;");
  db.exec(schema);

  console.log(`База создана: ${dbPath}`);

  // Перезаполнение таблиц: скрипт можно запускать повторно.
  db.exec("BEGIN");
  try {
    db.exec("DELETE FROM thing; DELETE FROM room;");
    db.exec("DELETE FROM sqlite_sequence WHERE name IN ('room', 'thing');");

    const insertRoom = db.prepare("INSERT INTO room (name) VALUES (?)");
    const insertThing = db.prepare(
      "INSERT INTO thing (name, room_id) VALUES (?, ?)",
    );

    let thingCount = 0;
    for (const room of seedRooms) {
      const { lastInsertRowid } = insertRoom.run(room.name);
      const roomId = Number(lastInsertRowid);
      for (const thingName of room.things) {
        insertThing.run(thingName, roomId);
        thingCount += 1;
      }
    }

    db.exec("COMMIT");
    console.log(
      `Тестовые данные: комнат — ${seedRooms.length}, вещей — ${thingCount}`,
    );
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }

  const objects = db
    .prepare(
      `SELECT type, name, sql FROM sqlite_master
       WHERE type IN ('table', 'index') AND name NOT LIKE 'sqlite_%'
       ORDER BY type, name`,
    )
    .all();

  for (const { name, sql } of objects) {
    console.log(`\n-- ${name}\n${sql};`);
  }

  // Проверка целостности и внешних ключей.
  console.log(
    "\nintegrity_check:",
    db.prepare("PRAGMA integrity_check;").get(),
  );
  console.log(
    "foreign_key_check:",
    db.prepare("PRAGMA foreign_key_check;").all(),
  );
} finally {
  db.close();
}
