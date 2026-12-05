# GymApp

Aplicación web para la gestión de socios de gimnasio desarrollada con HTML, CSS y JavaScript modular (ES Modules), persistencia simulada con `json-server` y alertas con SweetAlert2.

## Estructura del proyecto

- `pages/login.html`: formulario base de inicio de sesión.
- `pages/panel.html`: panel principal de inscripción, consulta y eliminación de socios.
- `js/config.js`: definición centralizada de `API_URL`.
- `js/api.js`: funciones de comunicación HTTP (`getMembers`, `createMember`, `deleteMember`, `findMemberByDocument`).
- `js/validators.js`: validaciones de campos obligatorios, documento numérico (6 a 10 dígitos), fechas no futuras y mayoría de edad (18+ calculada con año, mes y día).
- `js/panel.js`: manejo de estados de interfaz (`Cargando socios...`, `No hay socios registrados`, `No pudimos conectar con el servidor`), bloqueo de envío duplicado y alertas con SweetAlert2.
- `css/styles.css`: estilos base y animaciones.
- `db.json`: base de datos local para `json-server`.

## Ejecución local

1. Instalar dependencias:
   ```bash
   npm install
   ```
## Evidencias

- ![Panel de socios](./evidencias/01-panel-socios.png)
- ![Validaciones y alertas](./evidencias/02-validacion-sweetalert.png)
- ![API JSON Server](./evidencias/03-api-corriendo.png)
