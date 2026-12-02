const add = require('./add.js');
const multiply = require('./multiply.js');
const subtract = require('./subtract.js');
const divide = require('./divide.js');

const methodCalc = process.argv[2];
const firstNum = Number(process.argv[3]);
const secondNum = Number(process.argv[4]);

if (methodCalc === 'add') {
  console.log(add(firstNum, secondNum));
} else if (methodCalc === 'multiply') {
  console.log(multiply(firstNum, secondNum));
} else if (methodCalc === 'subtract') {
  console.log(subtract(firstNum, secondNum));
} else if (methodCalc === 'divide') {
  console.log(divide(firstNum, secondNum));
} else {
  throw new Error(`Неизвестная операция: ${methodCalc}`);
}
