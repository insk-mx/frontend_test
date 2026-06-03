export const question8 = () => {
  return `
    <section class="question-card">

      <h2 class="question-title">
        Pregunta 8
      </h2>

      <p class="question-description">
        Completa la función para obtener únicamente
        los números pares de un arreglo.
      </p>

      <p class="question-description">
        Dirígete al archivo:
      </p>

      <pre
        style="
          background:#222;
          color:#fff;
          padding:12px;
          border-radius:8px;
          margin-top:10px;
        "
      >
logic/evenNumbers.js
      </pre>

      <p
        class="question-description"
        style="margin-top:20px;"
      >
        Debes completar la función:
      </p>

      <pre
        style="
          background:#222;
          color:#00ff99;
          padding:12px;
          border-radius:8px;
          margin-top:10px;
        "
      >
getEvenNumbers(numbers)
      </pre>

      <p
        class="question-description"
        style="margin-top:20px;"
      >
        La función debe regresar un nuevo arreglo
        únicamente con los números pares.
      </p>

      <div
        class="example-box"
        style="margin-top:20px;"
      >

        <button
          id="run-array-tests-btn"
          style="
            padding:14px 20px;
            border:none;
            border-radius:8px;
            background:#6C63FF;
            color:white;
            cursor:pointer;
            font-size:16px;
          "
        >
          Ejecutar tests
        </button>

        <div
          id="array-test-results"
          style="
            margin-top:20px;
            display:flex;
            flex-direction:column;
            gap:10px;
          "
        ></div>

      </div>

    </section>
  `;
};