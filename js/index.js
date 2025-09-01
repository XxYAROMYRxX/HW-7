// Створити масив з трьох чисел. Змінити значення другого елемента масиву на 10
let numbers = [2, 5, 8];
numbers[1] = 10;
console.log(numbers);
// Створити масив із трьох рядків. Додати до масиву ще один рядок.
let strings = ["яблуко", "банан", "груша"];
strings.push("апельсин");
console.log(strings);
// Створити скрипт який поверне суму всіх чисел в масивi
let numbers2 = [4, 7, 2, 9];
let sum = 0;
for (let i = 0; i < numbers.length; i+1) {
  sum += numbers2[i];
}
console.log("Сума чисел у масиві:", sum);
// Створити масив з 5-ти чисел. Вивести на екран всі елементи масиву за допомогою циклу for.
let numbers3 = [10, 20, 30, 40, 50];
for (let i = 0; i < numbers3.length; i+=1) {
  console.log(numbers3[i]);
}
// Створити масив із 5-ти рядків. Вивести на екран кожен рядокз масиву, який містить більше 5-ти символів.
let strings2 = ["Привіт", "Світ", "JavaScript", "Код", "Рядок"];
for (let i = 0; i < strings.length; i+=1) {
  if (strings2[i].length > 5) {
    console.log(strings2[i]);
  }
}
// Створити масив з 10-ти чисел. Знайти та вивести на екран максимальне значення з масиву.
let numbers4 = [12, 45, 3, 67, 23, 89, 5, 34, 76, 10];
let max = numbers4[0];
for (let i = 1; i < numbers4.length; i+=1) {
  if (numbers4[i] > max) {
    max = numbers4[i];
  }
}
console.log("Максимальне значення:", max);
// Створити масив з 10-ти чисел. Знайти всі парні числа в масиві та вивести їх на екран.
let numbers5 = [11, 22, 33, 44, 55, 66, 77, 88, 99, 100];
for (let i = 0; i < numbers5.length; i+=1) {
  if (numbers5[i] % 2 === 0) {
    console.log(numbers5[i]);
  }
}