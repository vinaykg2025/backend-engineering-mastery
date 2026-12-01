function getFirst<T>(items: T[]): T | undefined {
  return items[0];
}

const firstNumber = getFirst([10, 20, 30]);
const firstName = getFirst(["Vinay", "Rahul", "Amit"]);

console.log(firstNumber);
console.log(firstName);