function getTime(): string {
    return new Date().toISOString();
}

console.log(`Current time: ${getTime()}`);

function printHello(): void {
    console.log("Hello, World!");
}

printHello();

function multiply(a: number, b: number = 5): number {
    console.log(`Multiplying ${a} and ${b}`);
    return a * b;
}

console.log(`${multiply(5, 3)}`);
console.log(`${multiply(5)}`);