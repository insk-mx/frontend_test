export const question9 = () => {
  return `
    <section class="question-card">

      <h2 class="question-title">
        Pregunta 9
      </h2>

      <p class="question-description">
        Completa la función para encontrar
        la palabra más larga de un arreglo.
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
logic/longestWord.js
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
findLongestWord(words)
      </pre>

      <p
        class="question-description"
        style="margin-top:20px;"
      >
        La función debe regresar la palabra
        más larga del arreglo.
      </p>

      <p
        class="question-description"
        style="margin-top:10px;"
      >
        Si existen varias palabras con el mismo tamaño,
        puedes regresar cualquiera de ellas.
      </p>

      <div
        class="example-box"
        style="margin-top:20px;"
      >

        <button
          id="run-longest-word-tests-btn"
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
          id="longest-word-results"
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