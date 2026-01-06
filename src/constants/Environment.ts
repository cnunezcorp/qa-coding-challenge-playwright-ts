/**
 * Enum utilizada para representar los diferentes ambientes disponibles.
 *
 * Cada ambiente contiene su URL base.
 *
 * @author Cristofer Nuñez
 * @version 1.0
 */
export class Environment {
    static DEV = 'DEV';
    static QA = 'QA';
    static PROD = 'PROD';

    static BASE_URL = 'https://the-internet.herokuapp.com';

    static environmentUrls: Record<string, string> = {
        [Environment.DEV]: Environment.BASE_URL,
        [Environment.QA]: Environment.BASE_URL,
        [Environment.PROD]: Environment.BASE_URL
    };

    /**
     * Obtiene el ambiente actual desde las variables de entorno.
     * @returns {string} El ambiente actual ya sea DEV, QA o PROD
     */
    static getCurrentEnvironment(): string {
        const env = process.env.ENV || process.env.ENVIRONMENT || Environment.QA;
        const envUpper = env.toUpperCase();
        const ambientesValidos = [Environment.DEV, Environment.QA, Environment.PROD];
        
        if (!ambientesValidos.includes(envUpper)) {
            console.error(`\nError: El ambiente "${env}" no es válido.`);
            console.error(`Ambientes disponibles: ${ambientesValidos.join(', ')}\n`);
            process.exit(1);
        }
        
        return envUpper;
    }

    static getBaseUrl(): string {
        const env = Environment.getCurrentEnvironment();
        return Environment.environmentUrls[env] || Environment.environmentUrls[Environment.QA];
    }
}

