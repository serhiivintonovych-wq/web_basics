// 1. Вихідний код з умови (виведе 1 через hoisting локальної function a() усередині b())
var a = 1;
function b() {
  a = 10;
  return;
  function a() {}
}
b();
console.log("Вихідний код (очікувано 1):", a);

// 2. Виправлений код (прибрано function a() {}, тепер змінюється глобальна a -> виведе 10)
var aFixed = 1;
function bFixed() {
  aFixed = 10;
  return;
}
bFixed();
console.log("Виправлений код (очікувано 10):", aFixed);

// 3. Приклади унарних, бінарних та тернарних операторів
// Унарні (1 операнд)
let x = 5;
console.log("Унарний мінус:", -x);
console.log("Унарний плюс:", +"15");
console.log("Логічне НЕ:", !true);
x++;
console.log("Інкремент:", x);

// Бінарні (2 операнди)
console.log("Додавання:", 8 + 4);
console.log("Остача від ділення:", 10 % 3);
console.log("Більше ніж:", 10 > 3);
console.log("Логічне І:", true && false);

// Тернарний (3 операнди: умова ? якщо так : якщо ні)
let age = 17;
let access = age >= 18 ? "Доступно" : "Недоступно";
console.log("Тернарний оператор:", access);

// 4. Скріпт з concat()
const line1 = "Нехай завжди буде сонце,\n";
const line2 = "Нехай завжди буде небо,\n";
const line3 = "Нехай завжди буде мама,\n";
const line4 = "Нехай завжди буду я.";

const poem = line1.concat(line2, line3, line4);
console.log(poem);

