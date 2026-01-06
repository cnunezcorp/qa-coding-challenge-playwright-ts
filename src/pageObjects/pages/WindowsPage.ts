/**
 * Page Object para la página de Windows.
 *
 * Contiene locators y métodos para manejar múltiples ventanas del navegador.
 *
 * @author Cristofer Nuñez
 * @version 1.0
 */
import { Page, BrowserContext, Locator } from '@playwright/test';
import { BasePage } from '../BasePage';

export class WindowsPage extends BasePage {
    readonly context: BrowserContext;
    readonly clickHereLink: Locator;

    private newWindowText: string | null = null;

    constructor(page: Page, context: BrowserContext) {
        super(page);
        this.context = context;

        this.clickHereLink = page.getByRole('link', { name: 'Click Here' });
    }

    async navigate(): Promise<void> {
        await this.navigateTo('/windows');
    }

    async clickHereToOpenNewWindow(): Promise<Page> {
        const [newPage] = await Promise.all([
            this.context.waitForEvent('page'),
            this.clickHereLink.click()
        ]);
        
        return newPage;
    }

    //Cierra la primera pagina y se queda en la nueva
    async closeFirstPageAndKeepNew(): Promise<void> {
        const pages = this.context.pages();
        if (pages.length > 1) {
            const firstPage = pages[0];
            if (firstPage && !firstPage.isClosed()) {
                await firstPage.close();
            }
        }
    }

    async getNewWindowText(newPage: Page): Promise<string> {
        const newWindowHeading = newPage.getByRole('heading', { name: 'New Window' });
        await newWindowHeading.waitFor({ state: 'visible' });
        this.newWindowText = await newWindowHeading.textContent();
        return this.newWindowText || '';
    }

    printNewWindowText(): void {
        console.log('Texto obtenido: ' + this.newWindowText);
    }
}