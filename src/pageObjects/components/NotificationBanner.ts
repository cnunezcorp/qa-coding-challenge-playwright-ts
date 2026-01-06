/**
 * Componente reutilizable para el banner de notificación.
 *
 * @author Cristofer Nuñez
 * @version 1.0
 */
import { Page, Locator } from '@playwright/test';

export class NotificationBanner {
    readonly page: Page;
    readonly closeButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.closeButton = page.locator('div.tox-notification').getByRole('button', { name: 'Close' }).first();
    }

    /**
     * Cierra el banner si está visible.
     * Espera a que aparezca, lo cierra y espera a que desaparezca.
     */
    async closeIfVisible(): Promise<void> {
        try {
            const bannerLocator = this.page.locator('div.tox-notification').first();
            await bannerLocator.waitFor({ state: 'visible', timeout: 10000 }).catch(() => {});
            
            if (await this.closeButton.isVisible({ timeout: 2000 }).catch(() => false)) {
                await this.closeButton.click();
                await bannerLocator.waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {});
                await this.page.waitForTimeout(500);
            }
        } catch (e) { }
    }
}

