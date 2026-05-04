"use client";

/**
 * CodetriXGetPanel
 *
 * Componente que implementa una interfaz para realizar peticiones GET a una API.
 * Recibe los textos como props y los envía como query parameters en una petición GET.
 *
 * Características:
 * - Validación de campos antes de enviar la petición
 * - Construcción dinámica de URL con query parameters
 * - Manejo de estados de carga, éxito y error
 */

import { FormEvent, useState } from "react";

/**
 * Interface para las props del componente
 * @property textA - Primer texto a enviar (código del alumno)
 * @property textB - Segundo texto a enviar (código a canjear)
 * @property setTextA - Función para actualizar textA
 * @property setTextB - Función para actualizar textB
 */
interface CodetriXGetPanelProps {
  textA: string;
  textB: string;
  setTextA: (value: string) => void;
  setTextB: (value: string) => void;
}

/**
 * Interface para el estado de la API
 * @property status - Mensaje de estado actual de la operación
 * @property isError - Indica si hubo un error en la petición
 * @property response - Respuesta de la API o mensaje de error
 * @property isLoading - Indica si hay una petición en curso
 */
type GetApiState = {
  status: string;
  isError: boolean;
  response: string;
  isLoading: boolean;
};

// URL de la API, configurable por variable de entorno
const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "https://httpbin.org/get";

// Estado inicial del componente
const initialState: GetApiState = {
  status: "Estado: esperando entrada...",
  isError: false,
  response: "La respuesta de la API aparecerá aquí.",
  isLoading: false,
};

export function CodetriXGetPanel({ textA, textB, setTextA, setTextB }: CodetriXGetPanelProps) {
  // Estado para controlar la respuesta de la API
  const [apiState, setApiState] = useState<GetApiState>(initialState);

  /**
   * Maneja el evento de submit del formulario
   * Valida los inputs, construye la URL con query parameters y realiza la petición GET
   * @param event - Evento de submit del formulario
   */
  const handleGetClick = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Validación: eliminar espacios y verificar que no estén vacíos
    const trimmedTextA = textA.trim();
    const trimmedTextB = textB.trim();

    if (!trimmedTextA || !trimmedTextB) {
      setApiState({
        status: "Estado: por favor completa ambos campos.",
        isError: true,
        response: "Error: Los campos no pueden estar vacíos.",
        isLoading: false,
      });
      return;
    }

    // Actualizar estado a "cargando"
    setApiState({
      status: "Estado: consultando datos a la API...",
      isError: false,
      response: "Procesando...",
      isLoading: true,
    });

    // Construcción de URL con query parameters
    const url = new URL(API_URL);
    url.searchParams.append("textA", trimmedTextA);
    url.searchParams.append("textB", trimmedTextB);
    url.searchParams.append("timestamp", new Date().toISOString());

    try {
      // Petición GET a la API
      const response = await fetch(url.toString(), {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      // Verificar si la respuesta fue exitosa
      if (!response.ok) {
        throw new Error(`La API respondió con estado ${response.status}`);
      }

      // Parsear respuesta JSON
      const data: unknown = await response.json();

      // Actualizar estado con éxito
      setApiState({
        status: "Estado: consulta completada.",
        isError: false,
        response: JSON.stringify(data, null, 2),
        isLoading: false,
      });
    } catch (error) {
      // Manejo de errores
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
      <form className="api-form" onSubmit={handleGetClick}>
        <label htmlFor="textA-get">Código del alumno</label>
        <input
          type="text"
          id="textA-get"
          name="textA"
          placeholder="Escribe el primer texto..."
          required
          value={textA}
          onChange={(event) => setTextA(event.target.value)}
        />

        <label htmlFor="textB-get">Código a canjear</label>
        <input
          type="text"
          id="textB-get"
          name="textB"
          placeholder="Escribe el segundo texto..."
          required
          value={textB}
          onChange={(event) => setTextB(event.target.value)}
        />

        <button type="submit" disabled={apiState.isLoading}>
          {apiState.isLoading ? "Consultando..." : "Consultar"}
        </button>
      </form>

      <section className="output" aria-live="polite">
        <p className={`status ${apiState.isError ? "error" : ""}`}>{apiState.status}</p>
        <pre className="response">{apiState.response}</pre>
      </section>
    </>
  );
}
