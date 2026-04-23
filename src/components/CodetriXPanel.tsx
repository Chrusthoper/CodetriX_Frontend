"use client";

import { FormEvent, useState } from "react";
import { MatrixRain } from "@/components/MatrixRain";
import { useApiSubmit } from "@/hooks/useApiSubmit";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "https://httpbin.org/post";

export function CodetriXPanel() {
  const [textA, setTextA] = useState("");
  const [textB, setTextB] = useState("");
  const { apiState, submit } = useApiSubmit(API_URL);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const payload = {
      textA: textA.trim(),
      textB: textB.trim(),
      timestamp: new Date().toISOString(),
    };

    await submit(payload);
  };

  return (
    <>
      <MatrixRain />

      <main className="panel" role="main">
        <header className="panel__header">
          <p className="badge">SISTEMA ACTIVO</p>
          <h1>CodetriX</h1>
          <p className="subtitle">Ingresa dos bloques de texto para enviarlos a una API.</p>
        </header>

        <form className="api-form" onSubmit={handleSubmit}>
          <label htmlFor="textA">Codigo del alumno</label>
          <input
            type="text"
            id="textA"
            name="textA"
            placeholder="Escribe el primer texto..."
            required
            value={textA}
            onChange={(event) => setTextA(event.target.value)}
          />

          <label htmlFor="textB">Codigo a canjear</label>
          <input
            type="text"
            id="textB"
            name="textB"
            placeholder="Escribe el segundo texto..."
            required
            value={textB}
            onChange={(event) => setTextB(event.target.value)}
          />

          <button type="submit" disabled={apiState.isLoading}>
            {apiState.isLoading ? "Transmitiendo..." : "Transmitir"}
          </button>
        </form>

        <section className="output" aria-live="polite">
          <p className={`status ${apiState.isError ? "error" : ""}`}>{apiState.status}</p>
          <pre className="response">{apiState.response}</pre>
        </section>
      </main>
    </>
  );
}
