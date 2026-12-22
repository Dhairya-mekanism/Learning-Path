const path = require("path");

function add(a, b) {
  return a + b;
}

function multiply(a, b) {
  return a * b;
}

function greet(name) {
  return `Hello, ${name}! Running from: ${path.basename(__dirname)}`;
}

module.exports = {
  add,
  multiply,
  greet,
};