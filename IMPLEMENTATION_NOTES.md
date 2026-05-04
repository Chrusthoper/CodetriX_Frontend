# Notas de Implementación - API GET en CodetriX Frontend

## Fecha de Implementación
2026-05-02

## Descripción General
Esta implementación añade funcionalidad de peticiones GET al proyecto CodetriX Frontend, complementando la existente funcionalidad POST.

## Cambios Realizados

### 1. Nuevo Componente: CodetriXGetPanel.tsx
**Ubicación:** `src/components/CodetriXGetPanel.tsx`

**Características principales:**
- Interfaz completa para realizar peticiones GET a una API
- Dos campos de entrada: "Código del alumno" y "Código a canjear"
- Validación de campos antes de enviar la petición
- Construcción dinámica de URL con query parameters
- Manejo robusto de errores con mensajes descriptivos
- Estados de carga visual para mejorar la UX
- Respuesta JSON formateada para fácil lectura
- Efecto visual MatrixRain en el fondo

**Detalles técnicos:**
- **TypeScript:** Interface `GetApiState` para tipado fuerte del estado
- **React Hooks:** `useState` para gestión de estado local
- **Validación:** Trim de espacios y verificación de campos vacíos
- **URL Construction:** Uso de `URL` API con `searchParams.append()`
- **Error Handling:** Try-catch con mensajes específicos por tipo de error
- **Environment Variable:** Soporte para `NEXT_PUBLIC_API_URL`

### 2. Patrones de Diseño Seguidos
El componente sigue exactamente los patrones establecidos en `CodetriXPanel.tsx`:
- Estructura de estados idéntica
- Nomenclatura consistente
- Manejo de eventos similar
- Estilos y clases CSS reutilizables
- Accesibilidad con atributos ARIA

### 3. Diferencias Clave: GET vs POST

**CodetriXPanel.tsx (POST):**
- Envía datos en el cuerpo de la petición (body)
- Método: `POST`
- Content-Type: `application/json`
- Body: `JSON.stringify(payload)`

**CodetriXGetPanel.tsx (GET):**
- Envía datos como query parameters en la URL
- Método: `GET`
- URL construction: `new URL()` + `searchParams.append()`
- Sin cuerpo en la petición

### 4. Configuración de Variables de Entorno
```bash
# Opcional: Configurar URL de la API
NEXT_PUBLIC_API_URL=https://tu-api.com/endpoint
```

Por defecto, usa `https://httpbin.org/get` para pruebas.

## Uso del Componente

### Importación
```tsx
import { CodetriXGetPanel } from "@/components/CodetriXGetPanel";
```

### Implementación Básica
```tsx
export default function Page() {
  return <CodetriXGetPanel />;
}
```

## Estructura de Query Parameters
La petición GET construye la URL siguiente:
```
https://api-url.com/endpoint?textA=valor1&textB=valor2&timestamp=2026-05-02T12:00:00.000Z
```

## Manejo de Estados

### Estados de la API
1. **Esperando entrada:** Estado inicial
2. **Validación:** Campos vacíos o inválidos
3. **Cargando:** Petición en curso
4. **Éxito:** Respuesta recibida correctamente
5. **Error:** Fallo en la conexión o API

### Mensajes de Estado
- `"Estado: esperando entrada..."` - Inicial
- `"Estado: por favor completa ambos campos."` - Validación
- `"Estado: consultando datos a la API..."` - Cargando
- `"Estado: consulta completada."` - Éxito
- `"Estado: error al conectar con la API."` - Error

## Accesibilidad
- Uso de atributos `aria-live="polite"` para actualizaciones de estado
- Labels asociados correctamente con inputs mediante `htmlFor`
- Roles semánticos (`role="main"`)
- Navegación por teclado soportada

## Testing Recomendado
1. **Validación de campos:** Probar con campos vacíos y espacios
2. **Petición exitosa:** Verificar respuesta JSON correcta
3. **Manejo de errores:** Probar con API no disponible
4. **Estados de carga:** Verificar UI durante petición
5. **Responsive:** Comportamiento en diferentes tamaños de pantalla

## Próximos Pasos Sugeridos
1. Integrar con componente toggle para cambiar entre POST/GET
2. Añadir tests unitarios con Jest y React Testing Library
3. Implementar retry logic para peticiones fallidas
4. Añadir logging para debugging en producción
5. Considerar implementar cache de respuestas

## Notas de Desarrollo
- El componente es fully client-side (`"use client"`)
- Compatible con Next.js 16.2.3 y React 19.2.4
- Sigue convenciones de TypeScript estrictas
- Requiere estilos CSS existentes en `globals.css`

## Créditos
Desarrollado como parte del equipo de implementación GET API.
Fecha: 2026-05-02
