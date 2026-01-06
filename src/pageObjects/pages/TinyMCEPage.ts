/**
 * Page Object para la página TinyMCE Editor.
 *
 * Contiene locators y métodos.
 * debido a que los botones de TinyMCE estan deshabilitados en la página de prueba,
 * se utiliza page.evaluate() para interactuar directamente con la API.
 *
 * @author Cristofer Nuñez
 * @version 1.0
 */
import { Page, FrameLocator, Locator } from '@playwright/test';
import { BasePage } from '../BasePage';
import { NotificationBanner } from '../components/NotificationBanner';
import { Color } from '../../constants/Color';

export class TinyMCEPage extends BasePage {
    readonly notificationBanner: NotificationBanner;
    
    // Locators
    readonly editorFrame: FrameLocator;
    readonly editorBody: Locator;

    constructor(page: Page) {
        super(page);
        this.notificationBanner = new NotificationBanner(page);

        this.editorFrame = page.frameLocator('iframe[id*="mce_"]').first();
        this.editorBody = this.editorFrame.locator('body#tinymce');
    }

    async navigate(): Promise<void> {
        await this.navigateTo('/tinymce');
        await this.page.waitForLoadState('networkidle');
        await this.waitForLoadPage();
        await this.notificationBanner.closeIfVisible();
        await this.waitForLoadPage();
    }

    private async waitForLoadPage(): Promise<void> {
        await this.page.waitForFunction('typeof tinymce !== "undefined" && tinymce.activeEditor !== null');
    }

    // Borra todo el contenido del editor.
    async clearContent(): Promise<void> {
        await this.waitForLoadPage();
        await this.page.evaluate(() => {
            if ((window as any).tinymce?.activeEditor) {
                (window as any).tinymce.activeEditor.setContent('');
            }
        });
    }

    /**
     * Escribe texto en negritas en el editor.
     * @param {string} text El texto a escribir
     */
    async writeBoldText(text: string): Promise<void> {
        await this.waitForLoadPage();
        await this.page.evaluate((text: string) => {
            if ((window as any).tinymce?.activeEditor) {
                (window as any).tinymce.activeEditor.insertContent(`<strong>${text}</strong>`);
            }
        }, text);
    }

    async alignTextCenter(): Promise<void> {
        await this.page.evaluate(() => {
            const editor = (window as any).tinymce?.activeEditor;
            if (editor) {
                const content = editor.getContent();
                editor.setContent(`<div style="text-align: center;">${content}</div>`);
            }
        });
    }

    async changeTextColor(color: Color): Promise<void> {
        const colorHex = color.getCodigoHex();
        await this.page.evaluate((hex: string) => {
            const editor = (window as any).tinymce?.activeEditor;
            if (editor) {
                const body = editor.getBody();
                body.style.color = hex;
                const elements = body.getElementsByTagName('*');
                for (let i = 0; i < elements.length; i++) {
                    (elements[i] as HTMLElement).style.color = hex;
                }
            }
        }, colorHex);
    }


    async getVisibleText(): Promise<string> {
        await this.waitForLoadPage();
        const texto = await this.page.evaluate(() => {
            const editor = (window as any).tinymce?.activeEditor;
            if (editor) {
                return editor.getBody().innerText || editor.getBody().textContent || '';
            }
            return '';
        });
        return texto;
    }


    async getHtmlContent(): Promise<string> {
        await this.waitForLoadPage();
        const html = await this.page.evaluate(() => {
            const editor = (window as any).tinymce?.activeEditor;
            if (editor) {
                return editor.getBody().innerHTML || '';
            }
            return '';
        });
        return html;
    }

    async isTextCentered(): Promise<boolean> {
        const html = await this.getHtmlContent();
        return html.includes('text-align: center');
    }

    generateTextWithDateTime(text: string): string {
        const now = new Date();
        const dia = String(now.getDate()).padStart(2, '0');
        const mes = String(now.getMonth() + 1).padStart(2, '0');
        const anio = now.getFullYear();
        const hora = String(now.getHours()).padStart(2, '0');
        const minutos = String(now.getMinutes()).padStart(2, '0');
        const segundos = String(now.getSeconds()).padStart(2, '0');
        
        const fechaHora = `${dia}/${mes}/${anio} ${hora}:${minutos}:${segundos}`;
        return `${text} ${fechaHora}`;
    }
}

