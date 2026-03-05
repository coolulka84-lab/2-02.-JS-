const isDay = true;
let color = null;
if (isDay) {
  color = "black";
} else {
  color = "white";
}

console.log(color);

if (isDay) {
  document.writeln(`<p> <span style="color: ${color};">Добрий день</span></p>`);
} else {
  document.writeln(`<p> <span style="color: ${color};">Доброї ночі</span></p>`);
}

console.log(document.body.style.background);
if (isDay) {
  document.body.style.background = "white";
} else {
  document.body.style.background = "black";
}

const isOnline = true;
if (!isOnline) {
  alert(
    `Ваше повідомлення буде відправлено при під'єднанні до мережі Інтернет`,
  );
}

let sum = Number(prompt(`Введіть суму вашого замовлення`));
let discount = 0;
if (sum > 500 && sum < 800) {
  discount = 0.03;
  console.log(
    `Ви отримали знижку 3% на ваше замовлення! Сума замовлення зі знижкою: ${sum - sum * discount} грн.`,
  );
} else if (sum >= 800) {
  discount = 0.05;
  console.log(
    `Ви отримали знижку 5% на ваше замовлення! Сума замовлення зі знижкою: ${sum - sum * discount} грн.`,
  );
} else if (sum < 500) {
  console.log(`На ваше замовлення не діє знижка!`);
}
