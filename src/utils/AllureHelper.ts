/**
 * Helper para gestionar Allure Reports con Playwright.
 *
 * Proporciona funcionalidades para agregar screenshots, steps y attachments
 * a los reportes de Allure de manera organizada, con resaltado de elementos.
 *
 * @author Cristofer Nuñez
 * @version 1.0
 */
import * as fs from 'fs';
import * as path from 'path';
import { v4 as uuidv4 } from 'uuid';
import { Page, Locator } from '@playwright/test';

export class AllureHelper {
    private static currentTestCase: any = null;
    private static steps: any[] = [];
    private static currentStepIndex: number = -1;

    /**
     * Inicia un nuevo step en Allure.
     * @param {string} name Nombre del step
     * @returns {number} Índice del step creado
     */
    static startStep(name: string): number {
        const step = {
            uuid: uuidv4(),
            name: name,
            status: 'passed',
            stage: 'finished',
            start: Date.now(),
            stop: null,
            attachments: [],
            steps: []
        };
        this.steps.push(step);
        this.currentStepIndex = this.steps.length - 1;
        return this.currentStepIndex;
    }

    /**
     * Finaliza el step actual.
     * @param {string} status marca el estado del step
     */
    static endStep(status: string = 'passed'): void {
        if (this.currentStepIndex >= 0 && this.currentStepIndex < this.steps.length) {
            this.steps[this.currentStepIndex].status = status;
            this.steps[this.currentStepIndex].stop = Date.now();
            this.currentStepIndex = -1;
        }
    }

    /**
     * Realiza una captura de pantalla y la guarda en allure-results.
     * Puede resaltar elementos antes de capturar.
     * @param {Page} page Instancia de Playwright Page
     * @param {string} name Texto que contendrá el screenshot
     * @param {Locator | Locator[]} elementOrElements elemento o array de elementos opcional para resaltar
     */
    static async captureScreenshot(
        page: Page, 
        name: string, 
        elementOrElements?: Locator | Locator[]
    ): Promise<string | null> {
        try {
            const elements = Array.isArray(elementOrElements) 
                ? elementOrElements 
                : (elementOrElements ? [elementOrElements] : []);
            
            const originalStyles: any[] = [];

            // Para resaltar los elementos si se pasan por parametro.
            if (elements.length > 0) {
                for (const element of elements) {
                    try {
                        const elementHandle = await element.elementHandle({ timeout: 2000 });
                        if (elementHandle) {
                            const originalStyle = await elementHandle.evaluate((el: any) => {
                                const style = {
                                    border: el.style.border || '',
                                    outline: el.style.outline || ''
                                };
                                el.style.border = '3px solid red';
                                el.style.outline = '2px solid orange';
                                return style;
                            });
                            
                            originalStyles.push({ elementHandle, style: originalStyle });
                        }
                    } catch (e) {
                        // Si falla el resaltado, continua con el screenshot sin resaltar
                    }
                }
            }

            // Captura el screenshot
            const screenshotBuffer = await page.screenshot({ fullPage: false });
            
            // Restaurar estilos originales
            if (originalStyles.length > 0) {
                for (const { elementHandle, style } of originalStyles) {
                    try {
                        if (style && elementHandle) {
                            await elementHandle.evaluate((el: any, style: any) => {
                                el.style.border = style.border || '';
                                el.style.outline = style.outline || '';
                            }, style);
                        } else if (elementHandle) {
                            await elementHandle.evaluate((el: any) => {
                                el.style.border = '';
                                el.style.outline = '';
                            });
                        }
                    } catch (e) { }
                }
            }

            // Guarda el screenshot en allure-results
            const screenshotsDir = path.join(process.cwd(), 'allure-results');
            if (!fs.existsSync(screenshotsDir)) {
                fs.mkdirSync(screenshotsDir, { recursive: true });
            }

            const uuid = uuidv4();
            const attachmentFileName = `${uuid}-attachment.png`;
            const attachmentPath = path.join(screenshotsDir, attachmentFileName);
            
            fs.writeFileSync(attachmentPath, screenshotBuffer);

            if (!fs.existsSync(attachmentPath)) {
                console.error(`Error: No se pudo guardar el archivo ${attachmentPath}`);
                return null;
            }

            const attachment = {
                uuid: uuid,
                name: name,
                source: attachmentFileName,
                type: 'image/png'
            };

            // Agrega el attachment al step actual
            if (this.currentStepIndex >= 0 && this.currentStepIndex < this.steps.length) {
                this.steps[this.currentStepIndex].attachments.push(attachment);
            } else {
                console.warn(`No hay step activo para el screenshot "${name}". El archivo se guardó pero no se agregará al reporte.`);
            }

            return uuid;
        } catch (error: any) {
            console.error('Error capturando screenshot:', error.message);
            console.error(error.stack);
            return null;
        }
    }

    /**
     * Agrega un attachment de texto al reporte.
     * @param {string} name Nombre del attachment
     * @param {string} content Contenido del attachment
     */
    static attachment(name: string, content: string): string | null {
        try {
            const screenshotsDir = path.join(process.cwd(), 'allure-results');
            if (!fs.existsSync(screenshotsDir)) {
                fs.mkdirSync(screenshotsDir, { recursive: true });
            }

            const uuid = uuidv4();
            const attachmentFileName = `${uuid}-attachment.txt`;
            const attachmentPath = path.join(screenshotsDir, attachmentFileName);
            fs.writeFileSync(attachmentPath, content, 'utf-8');

            if (!fs.existsSync(attachmentPath)) {
                console.error(`Error: No se pudo guardar el archivo ${attachmentPath}`);
                return null;
            }

            const attachment = {
                uuid: uuid,
                name: name,
                source: attachmentFileName,
                type: 'text/plain'
            };

            if (this.currentStepIndex >= 0 && this.currentStepIndex < this.steps.length) {
                this.steps[this.currentStepIndex].attachments.push(attachment);
            } else {
                console.warn(`No hay step activo para el attachment "${name}". El archivo se guardó pero no se agregará al reporte.`);
            }

            return uuid;
        } catch (error: any) {
            console.error('Error agregando attachment:', error.message);
            console.error(error.stack);
            return null;
        }
    }

    /**
     * Obtiene todos los steps creados y limpia la lista.
     * @returns {Array} Array de steps
     */
    static getSteps(): any[] {
        const steps = [...this.steps];
        this.steps = [];
        this.currentStepIndex = -1;
        return steps;
    }

    /**
     * Limpia todos los steps para iniciar un nuevo escenario.
     */
    static clearSteps(): void {
        this.steps = [];
        this.currentStepIndex = -1;
    }

    /**
     * Establece el test case actual.
     * @param {any} testCase Información del test case
     */
    static setCurrentTestCase(testCase: any): void {
        this.currentTestCase = testCase;
    }

    /**
     * Obtiene el test case actual.
     * @returns {any} Información del test case
     */
    static getCurrentTestCase(): any {
        return this.currentTestCase;
    }
}

