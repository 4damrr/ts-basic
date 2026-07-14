import greet from './hello';

let isActive: boolean = true;
let hasPermission = false;
let fullName: string = "John Doe";
let sentence: string = `Hello, my name is ${fullName}`;

console.log(sentence);

let named = "Alice";
let age = 30;
let isStudent = true;

console.log(`Name: ${named}, Age: ${age}, Is Student: ${isStudent}`);

const greetingMessage: string = greet("Bob");
console.log(greetingMessage);

let v: any = true;
v = "Now I'm a string";
console.log(Math.round(v));

let b: unknown = "wow";
console.log(Math.round(b as number));