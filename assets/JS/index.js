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

const isOnline = false;
if (!isOnline) {
  alert(
    `Ваше повідомлення буде відправлено при під'єднанні до мережі Інтернет`,
  );
}
