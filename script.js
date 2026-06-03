import { question1 } from "./modules/question1.js";
import { question2 } from "./modules/question2.js";
import { question3 } from "./modules/question3.js";
import { question4 } from "./modules/question4.js";
import { question5 } from "./modules/question5.js";
import { question6 } from "./modules/question6.js";
import { question7 } from "./modules/question7.js";
import { question8 } from "./modules/question8.js";
import { question9 } from "./modules/question9.js";
import { question10 } from "./modules/question10.js";

import { runWordCounterTests } from "./test/wordCounter.test.js";
import { runLongestWordTests } from "./test/longestWord.test.js";
import { runRectangleTests } from "./test/rectangle.test.js";
import { runEvenNumbersTests } from "./test/evenNumbers.test.js";

import { renderTestResults } from "./utils/renderTestResults.js";

const app = document.getElementById("app");

const questions = [
  question1,
  question2,
  question3,
  question4,
  question5,
  question6,
  question7,
  question8,
  question9,
  question10,
];

questions.forEach((question) => {
  app.innerHTML += question();
});

window.addEventListener("DOMContentLoaded", () => {
  /*
    TESTS RECTÁNGULO
  */

  const rectangleButton = document.getElementById("run-tests-btn");

  if (rectangleButton) {
    rectangleButton.addEventListener("click", () => {
      const results = runRectangleTests();

      renderTestResults("test-results", results);
    });
  }

  /*
    TESTS ARREGLOS
  */

  const arrayButton = document.getElementById("run-array-tests-btn");

  if (arrayButton) {
    arrayButton.addEventListener("click", () => {
      const results = runEvenNumbersTests();

      renderTestResults("array-test-results", results);
    });
  }

  const longestWordButton = document.getElementById(
    "run-longest-word-tests-btn",
  );

  if (longestWordButton) {
    longestWordButton.addEventListener("click", () => {
      const results = runLongestWordTests();

      renderTestResults("longest-word-results", results);
    });
  }

  const wordCounterButton = document.getElementById(
    "run-word-counter-tests-btn",
  );

  if (wordCounterButton) {
    wordCounterButton.addEventListener("click", () => {
      const results = runWordCounterTests();

      renderTestResults("word-counter-results", results);
    });
  }
});
