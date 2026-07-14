"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function getTime() {
    return new Date().toISOString();
}
console.log(`Current time: ${getTime()}`);
function printHello() {
    console.log("Hello, World!");
}
printHello();
function multiply(a, b = 5) {
    console.log(`Multiplying ${a} and ${b}`);
    return a * b;
}
console.log(`${multiply(5, 3)}`);
console.log(`${multiply(5)}`);
