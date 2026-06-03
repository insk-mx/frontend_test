import { getEvenNumbers } from "../logic/evenNumbers.js";

export function runEvenNumbersTests() {
  return [
    {
      name: "Test 1",
      passed:
        JSON.stringify(getEvenNumbers([1, 2, 3, 4])) === JSON.stringify([2, 4]),
    },

    {
      name: "Test 2",
      passed:
        JSON.stringify(getEvenNumbers([5, 8, 10, 11])) ===
        JSON.stringify([8, 10]),
    },

    {
      name: "Test 3",
      passed: JSON.stringify(getEvenNumbers([1, 3, 5])) === JSON.stringify([]),
    },
  ];
}
