/**
 * Page Object para la página de frames anidados.
 *
 * Contiene locators y métodos para extraer texto de frames anidados.
 *
 * @author Cristofer Nuñez
 * @version 1.0
 */
import { Page, FrameLocator, Locator } from '@playwright/test';
import { BasePage } from '../BasePage';

export class NestedFramesPage extends BasePage {
    private textosObtenidos: Set<string>;
    
    // Locators
    readonly topFrame: FrameLocator;
    readonly bottomFrame: FrameLocator;
    readonly frameTopLocator: Locator;
    readonly frameBottomLocator: Locator;

    constructor(page: Page) {
        super(page);
        this.textosObtenidos = new Set();
        
        // Locators
        this.topFrame = page.frameLocator('frame[name="frame-top"]');
        this.bottomFrame = page.frameLocator('frame[name="frame-bottom"]');
        this.frameTopLocator = page.locator('frame[name="frame-top"]');
        this.frameBottomLocator = page.locator('frame[name="frame-bottom"]');
    }

    async navigate(): Promise<void> {
        await this.navigateTo('/nested_frames');
        this.textosObtenidos = new Set();
    }

    async extractAllFrameTexts(): Promise<void> {
        await this.extractFrameTextsRecursive(this.page, 'Contenido Principal');
    }

    /**
     * Método recursivo para extraer los textos de frames.
     * @param {Page | FrameLocator} frameContext Contexto del frame actual
     * @param {string} context Ruta del contexto actual
     */
    private async extractFrameTextsRecursive(frameContext: Page | FrameLocator, context: string): Promise<void> {
        try {
            const frameElements = await frameContext.locator('frame, iframe').all();
            
            if (frameElements.length === 0) {
                try {
                    const bodyLocator = frameContext.locator('body').first();
                    const texto = await bodyLocator.textContent({ timeout: 2000 });
                    if (texto && texto.trim() !== '') {
                        this.textosObtenidos.add(texto.trim());
                    }
                } catch (e) {  }
                return;
            }

            // Recorre cada frame encontrado
            for (let i = 0; i < frameElements.length; i++) {
                try {
                    const name = await frameElements[i].getAttribute('name') || `frame-${i}`;
                    const frameContent = frameContext.frameLocator(`frame[name="${name}"], iframe[name="${name}"]`).first();
                    
                    try {
                        const frameBody = frameContent.locator('body').first();
                        const texto = await frameBody.textContent({ timeout: 2000 });
                        if (texto && texto.trim() !== '') {
                            this.textosObtenidos.add(texto.trim());
                        }
                    } catch (e) {
                        await this.extractFrameTextsRecursive(frameContent, context + ' -> ' + name);
                    }
                } catch (e) { }
            }
        } catch (e) {
            // Intenta obtener texto del body actual en caso de que falle
            try {
                const bodyLocator = frameContext.locator('body').first();
                const texto = await bodyLocator.textContent();
                if (texto && texto.trim() !== '') {
                    this.textosObtenidos.add(texto.trim());
                }
            } catch (err) { }
        }
    }

    getExtractedTexts(): string[] {
        return Array.from(this.textosObtenidos);
    }

    printTexts(): void {
        console.log('Textos obtenidos: ' + Array.from(this.textosObtenidos).join(', '));
    }

    /**
     * Obtiene los locators de los frames principales para resaltar.
     * @returns {Locator[]} Array de locators de los frames principales
     */
    getMainFrameLocators(): Locator[] {
        return [this.frameTopLocator, this.frameBottomLocator];
    }
}

