const day = Number(prompt("Введіть порядковий номер дня тижня (від 1 до 7'):"));
switch (day) {
  case 1:
    alert("Понеділок");
    break;
  case 2:
    alert("Вівторок");
    break;
  case 3:
    alert("Середа");
    break;
  case 4:
    alert("Четвер");
    break;
  case 5:
    alert("П'ятниця");
    break;
  case 6:
    alert("Субота");
    break;
  case 7:
    alert("Неділя");
    break;
  default:
    alert("Дня з таким номером не існує! Введіть число від 1 до 7.");
}
