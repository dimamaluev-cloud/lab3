// Группа: ^ начало, кириллические М3О-, три цифры, БВ-, две цифры, $ конец, u = режим Unicode
const groupPattern = /^М3О-\d{3}БВ-\d{2}$/u;

// Телефон: \+ \( \) экранированы, чтобы быть обычными символами
const phonePattern = /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/;

// E-mail (упрощённо): не-пробел и не-@, затем @, затем текст, точка, текст
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Дата: только ФОРМА ГГГГ-ММ-ДД, существование даты не проверяет
const datePattern = /^\d{4}-\d{2}-\d{2}$/;

// Функция: проверяет, что дата реально существует; принимает строку, возвращает true/false
function isRealDate(text) {
  // new Date(...) - конструктор: создаёт объект даты из строки (время в UTC, чтобы день не сдвинулся)
  const d = new Date(text + "T00:00:00Z");
  // isNaN(d) - возвращает true, если дата не получилась ("Invalid Date"); ! меняет на обратное
  // d.toISOString() - превращает дату обратно в строку вида 2026-03-03T00:00:00.000Z
  // .slice(0, 10) - берёт из строки первые 10 символов (ГГГГ-ММ-ДД)
  // === сравнивает с исходной строкой: если не совпало, дату "поправили", значит она была неверной
  return !isNaN(d) && d.toISOString().slice(0, 10) === text;
}

// Функция: проверяет URI штатным парсером; возвращает true/false
function isValidUri(text) {
  try {                 // try: пробуем выполнить код, ошибки перехватятся в catch
    new URL(text);      // new URL(...) - разбирает строку как URL; на некорректной бросает ошибку
    return true;        // return - выходит из функции с результатом; сюда дошли, значит ошибки не было
  } catch (e) {         // catch: выполняется только если в try случилась ошибка (e - её описание)
    return false;       // URI некорректный
  }
}

// Главная функция: вызывается по клику на кнопку (onclick="validate()" в HTML)
function validate() {
  // document.getElementById("...") - находит на странице элемент по его id
  // .value - берёт текст, который пользователь ввёл в это поле
  const fio = document.getElementById("fio").value;
  const group = document.getElementById("group").value;
  const phone = document.getElementById("phone").value;
  const email = document.getElementById("email").value;
  const date = document.getElementById("date").value;
  const uri = document.getElementById("uri").value;

  // Массив строк-результатов; условие ? "OK" : "ошибка" это краткое «если-иначе»
  const lines = [
    // fio.trim() - убирает пробелы по краям строки; .length - число символов; > 0 значит «не пусто»
    "ФИО: " + (fio.trim().length > 0 ? "OK" : "ошибка (пусто)"),
    // groupPattern.test(group) - проверяет строку по регулярке, возвращает true/false
    "Группа: " + (groupPattern.test(group) ? "OK" : "ошибка"),
    // phonePattern.test(phone) - то же для телефона
    "Телефон: " + (phonePattern.test(phone) ? "OK" : "ошибка"),
    // emailPattern.test(email) - то же для e-mail
    "E-mail: " + (emailPattern.test(email) ? "OK" : "ошибка"),
    // datePattern.test(date) - проверка только формы даты
    "Дата (форма): " + (datePattern.test(date) ? "OK" : "ошибка"),
    // isRealDate(date) - наша функция выше: проверка смысла даты
    "Дата (смысл): " + (isRealDate(date) ? "OK" : "такой даты нет"),
    // isValidUri(uri) - наша функция выше: проверка URI парсером
    "URI: " + (isValidUri(uri) ? "OK" : "ошибка"),
  ];

  // lines.join("\n") - склеивает все строки массива в одну, вставляя между ними перевод строки
  // .textContent = ... - записывает текст в элемент <pre id="result"> как обычный текст (не как HTML)
  document.getElementById("result").textContent = lines.join("\n");
}