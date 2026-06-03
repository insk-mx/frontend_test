export const question7 = () => {
  return `
    <section class="question-card">

      <h2 class="question-title">
        Pregunta 7
      </h2>

      <p class="question-description">
        Completa la función que calcula el área de un rectángulo.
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
logic/rectangle.js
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
calculateRectangleArea(width, height)
      </pre>

      <p
        class="question-description"
        style="margin-top:20px;"
      >
        Cuando termines, presiona el botón para ejecutar los tests.
      </p>

      <div
        class="example-box"
        style="margin-top:20px;"
      >

        <button
          id="run-tests-btn"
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
          id="test-results"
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