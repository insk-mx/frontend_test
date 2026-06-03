import { findLongestWord } from "../logic/longestWord.js";

export function runLongestWordTests() {
  return [
    {
      name: "Test 1",
      passed: findLongestWord(["hola", "javascript", "sol"]) === "javascript",
    },

    {
      name: "Test 2",
      passed: findLongestWord(["perro", "gato", "elefante"]) === "elefante",
    },

    {
      name: "Test 3",
      passed: findLongestWord(["a", "ab", "abc"]) === "abc",
    },
  ];
}
