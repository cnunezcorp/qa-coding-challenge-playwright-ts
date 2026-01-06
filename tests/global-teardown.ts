import * as fs from 'fs';
import * as path from 'path';
import { Environment } from '../src/constants/Environment';

async function globalTeardown() {
    // Crea el archivo environment.properties para Allure
    const allureResultsDir = path.join(process.cwd(), 'allure-results');
    if (fs.existsSync(allureResultsDir)) {
        const currentEnv = Environment.getCurrentEnvironment();
        const browser = process.env.BROWSER || 'chromium';
        
        const environmentContent = `Environment=${currentEnv}\nBrowser=${browser}`;
        const envFilePath = path.join(allureResultsDir, 'environment.properties');
        fs.writeFileSync(envFilePath, environmentContent, 'utf-8');
    }
}

export default globalTeardown;

