export function renderTestResults(containerId, results) {

  const resultsContainer =
    document.getElementById(containerId);

  resultsContainer.innerHTML = "";

  results.forEach((test) => {

    const element = document.createElement("div");

    element.style.padding = "12px";
    element.style.borderRadius = "8px";
    element.style.color = "white";
    element.style.fontWeight = "bold";

    if (test.passed) {

      element.style.background = "#16a34a";
      element.innerText = `✅ ${test.name} pasó`;

    } else {

      element.style.background = "#dc2626";
      element.innerText = `❌ ${test.name} falló`;

    }

    resultsContainer.appendChild(element);

  });

}