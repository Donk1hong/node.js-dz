const EventEmmiter = require('events');
const emitter = new EventEmmiter();
const add = require('./add.js');
const multiply = require('./multiply.js');
const subtract = require('./subtract.js');
const divide = require('./divide.js');

const methodCalc = process.argv[2];
const firstNum = Number(process.argv[3]);
const secondNum = Number(process.argv[4]);

emitter.on('add', (a, b) => {
  console.log(add(a, b));
});

emitter.on('multiply', (a, b) => {
  console.log(multiply(a, b));
});

emitter.on('subtract', (a, b) => {
  console.log(subtract(a, b));
});

emitter.on('divide', (a, b) => {
  console.log(divide(a, b));
});

if (!emitter.emit(`${methodCalc}`, firstNum, secondNum)) {
  throw new Error(`Неизвестная операция: ${methodCalc}`);
}
