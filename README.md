# Prueba Técnica QA - ASISYA

## 1. Descripción del proyecto

Este proyecto se realizó como parte de una prueba técnica.

El objetivo es realizar pruebas funcionales, automatizadas y de rendimiento sobre un entorno simulado de una plataforma de asistencia.

## 2. Herramientas utilizadas

- Visual Studio Code.
- Playwright.
- TypeScript.
- Postman.
- Postman Mock Server.
- Node.js.



## 3. Pruebas Frontend

Se creó una aplicación HTML simulada para representar el proceso de solicitud y seguimiento de asistencia.

Se automatizaron cinco casos de prueba:

- CP-001: Cargar formulario de asistencia.
- CP-002: Acceder a Mi Asistencia.
- CP-003: Visualizar estado de asistencia.
- CP-004: Validar datos del profesional.
- CP-005: Actualizar estado a En camino.

Las pruebas se realizaron utilizando Playwright y se configuró la generación de capturas y videos.

## 5. Pruebas API

Se creó una colección en Postman llamada ASISYA - API Testing.

Se trabajaron dos solicitudes:

- API-001: Crear solicitud de asistencia (POST).
- API-002: Consultar seguimiento de asistencia (GET).

Se validaron códigos de respuesta, estructura JSON, datos de respuesta y tiempos de respuesta.

Para las pruebas se utilizó Postman Mock Server.

## 6. Prueba de rendimiento

Se ejecutó una prueba con Postman Performance Testing sobre el endpoint de seguimiento.

Resultados obtenidos:

- Usuarios virtuales: 20.
- Duración: 1 minuto.
- Solicitudes enviadas: 6.253.
- Solicitudes por segundo: 103,08.
- Tiempo promedio: 152 ms.
- Porcentaje de fallos: 0%.

## 7. Disponibilidad y seguridad

Se documentó una estrategia propuesta para monitorear la disponibilidad del servicio durante las 24 horas.

La prueba de seguridad OWASP Top 10 quedó pendiente de ejecución ya que no cuento con experiencia solida sobre esto.

## 8. Consideraciones

Debido a que no se contó con acceso a la plataforma ni a los servicios reales de Asisya, se construyó un entorno simulado para desarrollar los ejercicios.

Los resultados de rendimiento y API corresponden al Mock Server de Postman y no representan el comportamiento de la infraestructura real de Asisya.

## 9. Ejecución del proyecto

Instalar las dependencias:

```bash
npm install
```

Abrir el entorno local:

```bash
npm start
```

Ejecutar las pruebas automatizadas:

```bash
npx playwright test
```

Para consultar los resultados de las pruebas, revisar la carpeta de evidencias y los reportes generados por Playwright.


## Nota: Se realizo con apoyo de la IA Gemini en ciertas secciones ya que la experiencia no es tan amplia en automatizacion en postman , renidmiento y creacion de mock.