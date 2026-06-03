export const question10 = () => {
  return `
    <section class="question-card">

      <h2 class="question-title">
        Pregunta 10
      </h2>

      <p class="question-description">
        Completa la función para contar
        cuántas veces aparece cada palabra
        dentro de un arreglo.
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
logic/wordCounter.js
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
countWords(words)
      </pre>

      <p
        class="question-description"
        style="margin-top:20px;"
      >
        La función debe regresar un objeto
        con el conteo de cada palabra.
      </p>

      <p
        class="question-description"
        style="margin-top:10px;"
      >
        Ejemplo:
      </p>

      <pre
        style="
          background:#111;
          color:#fff;
          padding:12px;
          border-radius:8px;
          margin-top:10px;
        "
      >
Entrada:
["hola", "adios", "hola"]

Salida:
{
  hola: 2,
  adios: 1
}
      </pre>

      <div
        class="example-box"
        style="margin-top:20px;"
      >

        <button
          id="run-word-counter-tests-btn"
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
          id="word-counter-results"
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