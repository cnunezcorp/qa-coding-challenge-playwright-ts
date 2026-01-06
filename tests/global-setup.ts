import * as fs from 'fs';
import * as path from 'path';

async function globalSetup() {
    // Crear directorio de allure-results si no existe
    const allureResultsDir = path.join(process.cwd(), 'allure-results');
    if (!fs.existsSync(allureResultsDir)) {
        fs.mkdirSync(allureResultsDir, { recursive: true });
    }
}

export default globalSetup;

