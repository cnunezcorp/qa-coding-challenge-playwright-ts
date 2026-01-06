/**
 * Clase base para Page Objects.
 *
 * Proporciona funcionalidades comunes para todas las páginas.
 *
 * @author Cristofer Nuñez
 * @version 1.0
 */
import { Page } from '@playwright/test';
import { Environment } from '../constants/Environment';

export class BasePage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    /**
     * Navega a una URL relativa usando la URL base del environment.
     * @param {string} path Ruta relativa
     */
    async navigateTo(path: string): Promise<void> {
        const baseUrl = Environment.getBaseUrl();
        await this.page.goto(`${baseUrl}${path}`);
    }

}
