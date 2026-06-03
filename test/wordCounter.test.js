import { countWords }
from "../logic/wordCounter.js";

export function runWordCounterTests() {

  return [

    {
      name: "Test 1",
      passed:
        JSON.stringify(
          countWords([
            "hola",
            "adios",
            "hola"
          ])
        ) === JSON.stringify({
          hola: 2,
          adios: 1,
        }),
    },

    {
      name: "Test 2",
      passed:
        JSON.stringify(
          countWords([
            "a",
            "b",
            "a",
            "c",
            "b",
            "a"
          ])
        ) === JSON.stringify({
          a: 3,
          b: 2,
          c: 1,
        }),
    },

    {
      name: "Test 3",
      passed:
        JSON.stringify(
          countWords([])
        ) === JSON.stringify({}),
    },

  ];

}