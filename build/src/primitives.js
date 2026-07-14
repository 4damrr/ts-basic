"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const hello_1 = __importDefault(require("./hello"));
let isActive = true;
let hasPermission = false;
let fullName = "John Doe";
let sentence = `Hello, my name is ${fullName}`;
console.log(sentence);
let named = "Alice";
let age = 30;
let isStudent = true;
console.log(`Name: ${named}, Age: ${age}, Is Student: ${isStudent}`);
const greetingMessage = (0, hello_1.default)("Bob");
console.log(greetingMessage);
//# sourceMappingURL=primitives.js.map