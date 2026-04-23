/**
 * Hook personalizado para manejar envíos a la API
 */

import { useState, useCallback } from "react";
import { apiPost } from "@/services/apiClient";

type ApiState = {
  status: string;
  isError: boolean;
  response: string;
  isLoading: boolean;
};

const initialState: ApiState = {
  status: "Estado: esperando entrada...",
  isError: false,
  response: "La respuesta de la API aparecerá aquí.",
  isLoading: false,
};

type UnknownRecord = Record<string, unknown>;

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === "object" && value !== null;
}

function pickText(source: UnknownRecord, keys: string[]): string | null {
  for (const key of keys) {
    const value = source[key];
    if (typeof value === "string" && value.trim().length > 0) {
      return value.trim();
    }
  }

  return null;
}

function buildNaturalMessage(data: unknown): string {
  if (!isRecord(data)) {
    return "La operación se completó correctamente.";
  }

  const mainMessage =
    pickText(data, ["message", "mensaje", "detail", "descripcion", "description", "result"]) ??
    "La operación se completó correctamente.";

  const requestId = pickText(data, ["id", "requestId", "transactionId", "folio"]);

  let receivedInfo = "";
  const nestedJson = data["json"];
  if (isRecord(nestedJson)) {
    const textA = pickText(nestedJson, ["textA", "codigoAlumno", "studentCode"]);
    const textB = pickText(nestedJson, ["textB", "codigoCanje", "redeemCode"]);

    if (textA || textB) {
      const parts: string[] = [];
      if (textA) {
        parts.push(`código del alumno: ${textA}`);
      }
      if (textB) {
        parts.push(`código a canjear: ${textB}`);
      }
      receivedInfo = ` Datos recibidos (${parts.join(", ")}).`;
    }
  }

  const idInfo = requestId ? ` Folio de referencia: ${requestId}.` : "";

  return `${mainMessage}${idInfo}${receivedInfo}`.trim();
}

function mapFriendlyError(errorMessage: string): string {
  const normalized = errorMessage.toLowerCase();

  if (normalized.includes("failed to fetch") || normalized.includes("no se pudo conectar")) {
    return "No fue posible conectar con el servidor. Intenta de nuevo en unos segundos.";
  }

  if (normalized.includes("abort") || normalized.includes("tardó demasiado") || normalized.includes("timeout")) {
    return "La solicitud tardó más de lo esperado. Intenta nuevamente.";
  }

  if (normalized.includes("estado")) {
    return "El servidor respondió, pero no fue posible completar la operación.";
  }

  return "Ocurrió un inconveniente al procesar la solicitud. Vuelve a intentarlo.";
}

export function useApiSubmit(apiUrl: string) {
  const [apiState, setApiState] = useState<ApiState>(initialState);

  const submit = useCallback(
    async (payload: unknown) => {
      setApiState({
        status: "Estado: enviando datos a la API...",
        isError: false,
        response: "Procesando...",
        isLoading: true,
      });

      const result = await apiPost(apiUrl, payload);

      if (result.success) {
        setApiState({
          status: "Estado: transmisión completada.",
          isError: false,
          response: buildNaturalMessage(result.data),
          isLoading: false,
        });
      } else {
        setApiState({
          status: "Estado: error al conectar con la API.",
          isError: true,
          response: mapFriendlyError(result.error || "Error desconocido"),
          isLoading: false,
        });
      }
    },
    [apiUrl]
  );

  const reset = useCallback(() => {
    setApiState(initialState);
  }, []);

  return { apiState, submit, reset };
}
