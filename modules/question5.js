export const question5 = () => {
  return `
    <section class="question-card">

      <h2 class="question-title">
        Pregunta 5
      </h2>

      <p class="question-description">
        Replica la estructura mostrada en la imagen utilizando únicamente HTML y CSS.
      </p>

      <p class="question-description">
        El segundo cuadro debe estar posicionado encima del primero utilizando posiciones absolutas.
      </p>

      <div class="example-box">

        <img
          src="./images/q5.png"
          alt="Referencia pregunta 5"
          style="
            width: 100%;
            max-width: 350px;
            border-radius: 10px;
            display: block;
          "
        />

      </div>

      <div
        class="example-box"
        style="margin-top:20px;"
      >

        <p style="font-weight:bold; margin-bottom:12px;">
          Tu solución:
        </p>

        <!--
          EL USUARIO DEBE REPLICAR
          LA ESTRUCTURA AQUÍ
        -->

      </div>

    </section>
  `;
};