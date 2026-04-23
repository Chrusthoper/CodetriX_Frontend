/**
 * Cliente API con manejo centralizado de errores y respuestas
 */

type ApiResponse<T> = {
  success: boolean;
  data?: T;
  error?: string;
  timestamp: string;
};

type ApiOptions = {
  headers?: Record<string, string>;
  timeout?: number;
};

const DEFAULT_TIMEOUT = 10000; // 10 segundos

/**
 * Realizar una solicitud POST a la API
 */
export async function apiPost<T = unknown>(
  url: string,
  payload: unknown,
  options: ApiOptions = {}
): Promise<ApiResponse<T>> {
  const { headers = {}, timeout = DEFAULT_TIMEOUT } = options;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...headers,
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      return {
        success: false,
        error: `La API respondió con estado ${response.status}`,
        timestamp: new Date().toISOString(),
      };
    }

    const data: T = await response.json();

    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    };
  } catch (error) {
    clearTimeout(timeoutId);

    let errorMessage = "Error desconocido";

    if (error instanceof TypeError && error.message === "Failed to fetch") {
      errorMessage = "No se pudo conectar con la API";
    } else if (error instanceof Error) {
      if (error.name === "AbortError") {
        errorMessage = "La solicitud tardó demasiado tiempo";
      } else {
        errorMessage = error.message;
      }
    }

    return {
      success: false,
      error: errorMessage,
      timestamp: new Date().toISOString(),
    };
  }
}
