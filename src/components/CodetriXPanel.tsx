"use client";

import { FormEvent, useState } from "react";
import { MatrixRain } from "@/components/MatrixRain";
import { CodetriXGetPanel } from "@/components/CodetriXGetPanel";

type ApiState = {
  status: string;
  isError: boolean;
  response: string;
  isLoading: boolean;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "https://httpbin.org/post";

const initialState: ApiState = {
  status: "Estado: esperando entrada...",
  isError: false,
  response: "La respuesta de la API aparecerá aqui.",
  isLoading: false,
};

type ActiveTab = "post" | "get";

export function CodetriXPanel() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("post");
  const [textA, setTextA] = useState("");
  const [textB, setTextB] = useState("");
  const [apiState, setApiState] = useState<ApiState>(initialState);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setApiState({
      status: "Estado: enviando datos a la API...",
      isError: false,
      response: "Procesando...",
      isLoading: true,
    });

    const payload = {
      textA: textA.trim(),
      textB: textB.trim(),
      timestamp: new Date().toISOString(),
    };

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`La API respondio con estado ${response.status}`);
      }

      const data: unknown = await response.json();

      setApiState({
        status: "Estado: transmision completada.",
        isError: false,
        response: JSON.stringify(data, null, 2),
        isLoading: false,
      });
    } catch (error) {
      setApiState({
        status: "Estado: error al conectar con la API.",
        isError: true,
        response: error instanceof Error ? error.message : String(error),
        isLoading: false,
      });
    }
  };

  return (
    <>
      <MatrixRain />

      <main className="panel" role="main">
        <header className="panel__header">
          <p className="badge">SISTEMA ACTIVO</p>
          <h1>CodetriX</h1>
          <p className="subtitle">Selecciona el modo de operación:</p>
        </header>

        <div className="method-toggle">
          <button
            type="button"
            className={activeTab === "post" ? "active" : ""}
            onClick={() => setActiveTab("post")}
          >
            Modo POST
          </button>
          <button
            type="button"
            className={activeTab === "get" ? "active" : ""}
            onClick={() => setActiveTab("get")}
          >
            Modo GET
          </button>
        </div>

        {activeTab === "post" ? (
          <>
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
          </>
        ) : (
          <CodetriXGetPanel textA={textA} textB={textB} setTextA={setTextA} setTextB={setTextB} />
        )}
      </main>
    </>
  );
}
