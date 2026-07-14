function greet(name: string): string {
  return `Halo, ${name}!`;
}

export default greet;

const message: string = greet("Bibay");
console.log(message);