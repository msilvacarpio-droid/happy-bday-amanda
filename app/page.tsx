"use client";

import { useState } from "react";

export default function Home() {

  const [screen, setScreen] = useState(1);

  const [buttonPosition, setButtonPosition] = useState({
    top: "65%",
    left: "50%",
  });

  const [message, setMessage] = useState("Sí");

  const [moves, setMoves] = useState(0);

  const moveButton = () => {

    if (moves >= 3) {
      return;
    }

    const randomTop = Math.floor(Math.random() * 60) + 20;
    const randomLeft = Math.floor(Math.random() * 60) + 20;

    setButtonPosition({
      top: `${randomTop}%`,
      left: `${randomLeft}%`,
    });

    if (moves === 0) {
      setMessage("Atrápame");
    }

    if (moves === 1) {
      setMessage("Casi me tienes...");
    }

    if (moves === 2) {
      setMessage("Una última vez...");
    }

    setMoves(moves + 1);
  };

  const handleFinalClick = () => {

    if (moves >= 3) {
      setScreen(3);
    }

  };

  return (
    <main className="relative min-h-screen overflow-hidden flex items-center justify-center">

      {/* Fondo dinámico */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-700 pointer-events-none"
        style={{
          backgroundImage:
            screen === 2
              ? "url('/images/background_2.png')"
              : screen === 3
              ? "url('/images/background_3.png')"
              : screen === 4
              ? "url('/images/fondo_mensaje.png')"
              : "url('/images/background.png')",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-pink-300/20 pointer-events-none" />

      {/* PANTALLA 1 */}
      {screen === 1 && (
        <div className="relative z-10 text-center px-4 animate-fade">

          <h1
            className="
              text-[68px]
              md:text-[110px]
              leading-[0.9]
              font-bold
              text-[#fffaf5]
            "
            style={{
              fontFamily: "var(--font-script)",
              textShadow: `
                0 0 5px rgba(255,255,255,0.9),
                0 0 10px rgba(255,240,245,0.95),
                0 0 20px rgba(255,220,235,0.9),
                0 0 40px rgba(255,200,230,0.8),
                0 0 60px rgba(255,180,220,0.7)
              `,
            }}
          >
            Feliz
            <br />
            Cumpleaños
          </h1>

          <p
            className="
              mt-10
              text-lg
              md:text-xl
              tracking-[0.25em]
              text-[#fff5fb]
            "
            style={{
              fontFamily: "var(--font-elegant)",
            }}
          >
            Amanda Nevenka Dayanara
          </p>

          <button
            onClick={() => setScreen(2)}
            className="
              mt-12
              px-10
              py-4
              rounded-full
              bg-white/20
              backdrop-blur-md
              border border-white/30
              text-white
              text-xl
              hover:scale-105
              transition-all
              duration-500
              shadow-lg
            "
          >
            ¿Empezamos?
          </button>

        </div>
      )}

      {/* PANTALLA 2 */}
      {screen === 2 && (
        <div className="relative z-10 w-full h-screen animate-fade">

          <h2
            className="
              absolute
              top-24
              w-full
              text-center
              text-6xl
              text-white
            "
            style={{
              fontFamily: "var(--font-bangers)",
              textShadow: `
                0 0 10px rgba(255,255,255,0.9),
                0 0 25px rgba(255,220,240,0.8)
              `,
            }}
          >
            ¿Vamos?
          </h2>

          <button
            onMouseEnter={moveButton}
            onTouchStart={moveButton}
            onClick={handleFinalClick}
            style={{
              position: "absolute",
              top: buttonPosition.top,
              left: buttonPosition.left,
              transform: "translate(-50%, -50%)",
            }}
            className="
              px-8
              py-4
              rounded-full
              bg-fuchsia-500/80
              backdrop-blur-md
              border border-white/30
              text-white
              text-xl
              shadow-lg
              hover:scale-110
              hover:bg-fuchsia-400
              transition-all
              duration-500
              ease-out
            "
          >
            {message}
          </button>

        </div>
      )}

      {/* PANTALLA 3 */}
      {screen === 3 && (
        <div className="relative z-10 w-full h-screen flex items-center justify-center animate-fade">

          <div className="text-center px-6">

            <h2
              className="
                text-5xl
                md:text-7xl
                text-white
              "
              style={{
                fontFamily: "var(--font-lilita)",
                textShadow: `
                  0 0 8px rgba(255,255,255,0.8),
                  0 0 20px rgba(255,220,240,0.6)
                `,
              }}
            >
              Hola Amanda!
            </h2>

            <p
              className="
                mt-6
                text-lg
                md:text-2xl
                text-white/90
                tracking-wide
              "
              style={{
                fontFamily: "var(--font-elegant)",
              }}
            >
              Tengo algo para ti...
            </p>

            <button
              onClick={() => setScreen(4)}
              className="
                mt-10
                w-20
                h-20
                rounded-full
                bg-white/20
                backdrop-blur-md
                border
                border-white/30
                text-white
                text-3xl
                shadow-lg
                hover:scale-110
                hover:bg-white/30
                transition-all
                duration-500
              "
            >
              ▶
            </button>

          </div>

        </div>
      )}

      {/* PANTALLA 4 */}
      {screen === 4 && (
        <div className="relative z-10 w-full h-screen animate-fade">

          <div className="absolute inset-0 bg-black/30" />

          <div className="relative z-10 flex items-center justify-center h-full px-6 py-10">

            <div
              className="
                max-w-2xl
                w-full
                bg-white/15
                backdrop-blur-md
                border
                border-white/20
                rounded-3xl
                p-8
                text-white
                shadow-2xl
                overflow-y-auto
                max-h-[85vh]
              "
            >

              <p
                className="
                  text-base
                  md:text-lg
                  leading-8
                  text-center
                  whitespace-pre-line
                "
                style={{
                  fontFamily: "Arial, sans-serif",
                }}
              >
{`hola nuevamente, quería decir feliz cumpleaños espero lo pases bonito.

Otro año de aprendizajes y experiencias creo que estas siendo muy fuerte o estas aprendiendo a serlo. Solo espero/deseo que encuentres también momentos para ser feliz y estar tranquila ...mereces mucha felicidad no solo ser fuerte.

Te quiero mucho Amanda y lamento profundamente el hecho de estar distanciadas, pero solo mencionar algo que ya sabes solo estoy a una llamada de distancia en cualquier momento así sea solo para mencionarme cualquier cosa.

Era eso felicitarte y festejar tu vida en este día, y agradecerte por ser una persona siempre presente en mi vida y en la de mi familia pese a estar lejos me sigues enseñando cosas.

Gracias por cuidar de mi hermana y de estar pendiente de mi.

Te quiero mucho un abrazo fuerte.

Mayte.`}
              </p>

              <div className="flex justify-center mt-10">

                <button
                  onClick={() => setScreen(5)}
                  className="
                    w-16
                    h-16
                    rounded-full
                    bg-white/20
                    backdrop-blur-md
                    border
                    border-white/30
                    text-white
                    text-3xl
                    hover:scale-110
                    transition-all
                    duration-500
                  "
                >
                  →
                </button>

              </div>

            </div>

          </div>

        </div>
      )}

      {/* PANTALLA 5 */}
      {screen === 5 && (
        <div className="relative z-10 w-full min-h-screen animate-fade bg-black/70">

          <div className="flex flex-col items-center justify-center px-6 py-10">

            <p
              className="
                max-w-2xl
                text-center
                text-white
                text-lg
                md:text-2xl
                font-bold
                leading-9
                mb-10
              "
              style={{
                fontFamily: "Arial, sans-serif",
              }}
            >
              No tenemos muchas fotos juntas, pero esta es mi favorita no se si se nota pero estamos riendo. Es mi favorita porque yo estaba mal y tu me estabas apoyando y solo estamos conversando de cualquier cosa.

              <br />
              <br />

              Creo que no te lo agradecí suficiente pero gracias por estar pendiente.
            </p>

            <img
              src="/images/photo1.jpg"
              alt="Recuerdo"
              className="
                w-full
                max-w-md
                rounded-3xl
                shadow-2xl
                object-cover
              "
            />

            <button
              onClick={() => setScreen(6)}
              className="
                mt-10
                w-16
                h-16
                rounded-full
                bg-white/20
                backdrop-blur-md
                border
                border-white/30
                text-white
                text-3xl
                hover:scale-110
                transition-all
                duration-500
              "
            >
              →
            </button>

          </div>

        </div>
      )}

      {/* PANTALLA 6 */}
      {screen === 6 && (
        <div className="relative z-10 w-full min-h-screen animate-fade bg-black/70">

          <div className="flex flex-col items-center justify-center px-6 py-10">

            <p
              className="
                max-w-2xl
                text-center
                text-white
                text-2xl
                md:text-3xl
                font-bold
                leading-9
                mb-10
              "
              style={{
                fontFamily: "Arial, sans-serif",
              }}
            >
              Algunas fotos tuyas que tengo...
            </p>

            <img
              src="/images/photo2.jpg"
              alt="Recuerdo"
              className="
                w-full
                max-w-md
                rounded-3xl
                shadow-2xl
                object-cover
              "
            />

            <button
              onClick={() => setScreen(7)}
              className="
                mt-10
                w-16
                h-16
                rounded-full
                bg-white/20
                backdrop-blur-md
                border
                border-white/30
                text-white
                text-3xl
                hover:scale-110
                transition-all
                duration-500
              "
            >
              →
            </button>

          </div>

        </div>
      )}

      {/* PANTALLA 7 */}
      {screen === 7 && (
        <div className="relative z-10 w-full min-h-screen animate-fade bg-black/70">

          <div className="flex flex-col items-center justify-center px-6 py-10">

            <p
              className="
                max-w-2xl
                text-center
                text-white
                text-2xl
                md:text-3xl
                font-bold
                leading-9
                mb-10
              "
              style={{
                fontFamily: "Arial, sans-serif",
              }}
            >
              Evidencias de videollamadas, sí las conservo...
            </p>

            <img
              src="/images/photo3.jpg"
              alt="Videollamada"
              className="
                w-full
                max-w-md
                rounded-3xl
                shadow-2xl
                object-cover
              "
            />

            <button
              onClick={() => setScreen(8)}
              className="
                mt-10
                w-16
                h-16
                rounded-full
                bg-white/20
                backdrop-blur-md
                border
                border-white/30
                text-white
                text-3xl
                hover:scale-110
                transition-all
                duration-500
              "
            >
              →
            </button>

          </div>

        </div>
      )}

      {/* PANTALLA 8 */}
      {screen === 8 && (
        <div className="relative z-10 w-full min-h-screen animate-fade bg-black/70">

          <div className="flex flex-col items-center justify-center px-6 py-10">

            <p
              className="
                max-w-2xl
                text-center
                text-white
                text-lg
                md:text-2xl
                font-bold
                leading-9
                mb-10
              "
              style={{
                fontFamily: "Arial, sans-serif",
              }}
            >
              Acá cuando me enyuqué a doña Ela gracias también por estar, aunque es terrible la adoro.

              <br />
              <br />

              También esta cuando enyuquearon a la mentita panzona.

              <br />
              <br />

              Gracias por ayudarme, cuidar y el cariño para las niñas aunque vagas.
            </p>

            <img
              src="/images/photo4.jpg"
              alt="Recuerdo"
              className="
                w-full
                max-w-md
                rounded-3xl
                shadow-2xl
                object-cover
              "
            />

            <button
              onClick={() => setScreen(9)}
              className="
                mt-10
                w-16
                h-16
                rounded-full
                bg-white/20
                backdrop-blur-md
                border
                border-white/30
                text-white
                text-3xl
                hover:scale-110
                transition-all
                duration-500
              "
            >
              →
            </button>

          </div>

        </div>
      )}

      {/* PANTALLA 9 */}
      {screen === 9 && (
        <div className="relative z-10 w-full min-h-screen animate-fade bg-black/70">

          <div className="flex flex-col items-center justify-center px-6 py-10">

            <p
              className="
                max-w-2xl
                text-center
                text-white
                text-2xl
                md:text-3xl
                font-bold
                leading-9
                mb-10
              "
              style={{
                fontFamily: "Arial, sans-serif",
              }}
            >
              "La" Yury gracias también por cuidarla Amanda.
            </p>

            <img
              src="/images/photo5.jpg"
              alt="Yury"
              className="
                w-full
                max-w-md
                rounded-3xl
                shadow-2xl
                object-cover
              "
            />

            <button
              onClick={() => setScreen(10)}
              className="
                mt-10
                w-16
                h-16
                rounded-full
                bg-white/20
                backdrop-blur-md
                border
                border-white/30
                text-white
                text-3xl
                hover:scale-110
                transition-all
                duration-500
              "
            >
              →
            </button>

          </div>

        </div>
      )}

      {/* PANTALLA 10 */}
      {screen === 10 && (
        <div className="relative z-10 w-full min-h-screen animate-fade bg-black/70">

          <div className="flex flex-col items-center justify-center px-6 py-10">

            <p
              className="
                max-w-2xl
                text-center
                text-white
                text-2xl
                md:text-3xl
                font-bold
                leading-10
                mb-10
              "
              style={{
                fontFamily: "Arial, sans-serif",
              }}
            >
              Gracias por tanto y feliz cumpleaños un abrazote te quiero.

              <br />
              <br />

              Amaneciste 🌰?
            </p>

            <img
              src="/images/photo6.jpg"
              alt="Final"
              className="
                w-full
                max-w-md
                rounded-3xl
                shadow-2xl
                object-cover
              "
            />

            <button
              onClick={() => {
                setScreen(1);
                setMoves(0);
                setMessage("Sí");

                setButtonPosition({
                  top: "65%",
                  left: "50%",
                });
              }}
              className="
                mt-10
                px-8
                py-4
                rounded-full
                bg-white/20
                backdrop-blur-md
                border
                border-white/30
                text-white
                text-xl
                hover:scale-110
                transition-all
                duration-500
                shadow-lg
              "
            >
              ¿Otra vez?
            </button>

          </div>

        </div>
      )}

    </main>
  );
}