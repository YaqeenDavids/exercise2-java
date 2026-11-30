function sum(value) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return "The value passed is not a number";
    let count
    for (let i = 0; i  < value; i++){
      count+=i
    }
  }
return count
  if (value >= 0) {
    return (value * (Math.abs(value) + 1)) / 2;
  }
  console.log(sum(5));
  
  return -((Math.abs(value) * (Math.abs(value) + 1)) / 2);
}

function factorial(value) {
  if (typeof value !== "number" || !Number.isInteger(value) || value < 0) {
    throw new RangeError("Factorial requires a non-negative integer");
  }

  let result = 1;
  for (let number = 2; number <= value; number += 1) {
    result *= number;
  }

  return result;
}

function funkyMath(...values) {
  if (values.length === 2) {
    return values[1] - values[0];
  }

  if (values.length === 3) {
    return values[0] + values[1] + values[2];
  }

  if (values.length === 4) {
    return (values[0] + values[1]) / (values[2] + values[3]);
  }

  return "funkyMath expects 2, 3, or 4 arguments";
}

const currentArray = [1, 2, 33, 45, 6, 44];
const oddNumbers = [];

for (let index = currentArray.length - 1; index >= 0; index -= 1) {
  if (currentArray[index] % 2 !== 0) {
    oddNumbers.push(currentArray.splice(index, 1)[0]);
  }
}

oddNumbers.sort((first, second) => first - second);

let me = {
  firstName: "Yaqeen",
  lastName: "Davids",
  age: 20,
  favouriteColour: "green",
  dreamCar: "lamborghini aventador svj",
};

me.favouriteFood = "pizza";
delete me.age;
console.log(me);

module.exports = {
  sum,
  factorial,
  funkyMath,
  currentArray,
  oddNumbers,
  me,
};
