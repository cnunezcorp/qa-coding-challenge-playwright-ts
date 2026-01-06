# QA Coding Challenge Técnico - Playwright con TypeScript

## Autor

**Cristofer Nuñez**

## Requisitos

- **Node.js** (versión 16 o superior)
- **Java JDK** (Requerido para ejecutar Allure)
- **Allure Report** (para generar reportes)    
  - [Guía de instalación oficial](https://allurereport.org/docs/v2/install-for-windows/)

## Instalación

1. **Clonar o descargar el repositorio**
   ```bash
   git clone <url-del-repositorio>
   cd qa-coding-challenge-playwright-ts
   ```

2. **Instalar dependencias del proyecto**
   
   Ejecutar el siguiente comando dentro de la carpeta del proyecto para
   instalar todas las dependencias necesarias.
   ```bash
   npm install
   ```

3. **Instalar navegadores de Playwright**
   ```bash
   npx playwright install
   ```

## Ejecución de Pruebas

Todos los scripts se encuentran en el ```package.json```

El siguiente comando ejecuta todas las pruebas, debido a que, tienen el tag @Regression y limpia resultados previos
```bash
npm test                    # Sin interfaz gráfica en paralelo
npm run test:headed         # Con interfaz gráfica en paralelo
npm run test:headed:serial  # Con interfaz gráfica uno a uno
```

### Ejecuciones Específicas

```bash
npm run test:tinymce   # Página TinyMCE
npm run test:nested    # Página Nested Frames
npm run test:windows   # Página Windows
npm run test:debug     # Modo debug para depurar pruebas
```

## Reportes

El proyecto genera capturas de pantalla automáticas en cada paso para facilitar y hace highlight en el elemento con el que está interactuando.

**Para generar y abrir el reporte en el navegador**
   ```bash
   npm run allure:open
   ```

## Configuración de Entorno

Se pueden usar diferentes navegadores y entornos, sin necesidad de modificar el código

| Variable | Opciones Disponibles          | Por Defecto       |
|----------|---------------------------    |-------------------|
| BROWSER  | CHROME, FIREFOX, WEBKIT, EDGE | CHROME            |
| ENV      | DEV, QA y PROD                | QA                |

**Ejemplos:**
```bash
# PowerShell
$env:BROWSER="EDGE"; $env:ENV="QA"; npm test

# CMD
set BROWSER=EDGE  
set ENV=QA
npm test
```

## Características del Proyecto

- **Page Object Model (POM)**: Separación clara entre páginas y acciones
- **Allure Reports**: Reportes visuales con screenshots en cada paso de las pruebas e incluyen el resaltado de elementos, contiene integración mediante fixtures, e inyección directa de Page Objects en tests
- **Datos dinámicos**: Uso de fecha y hora actual para evitar inputs estáticos
- **Ejecución en múltiples navegadores**: Soporte para Chrome, Firefox, WebKit y Edge
- **Ejecución en múltiples entornos**: DEV, QA y PROD
---

