import { test, expect } from '../../fixtures';
import { AllureHelper } from '../../../src/utils/AllureHelper';

test.describe('Windows - Manejo de Ventanas', () => {
    test('Abrir una nueva ventana y obtener el texto mostrado', async ({ windowsPage, page, context, allure }) => {
        allure.startStep('Navegar a la página principal');
        await windowsPage.navigate();
        await AllureHelper.captureScreenshot(page, 'Página Principal');
        allure.endStep('passed');

        allure.startStep('Hacer clic en el enlace para abrir una nueva ventana');
        const newPage = await windowsPage.clickHereToOpenNewWindow();
        await AllureHelper.captureScreenshot(page, 'Se hace clic en el texto "Click Here" para abrir una nueva ventana', [windowsPage.clickHereLink]);
        allure.endStep('passed');

        allure.startStep('Cerrar la pestaña anterior');
        await windowsPage.closeFirstPageAndKeepNew();
        await AllureHelper.captureScreenshot(newPage, 'Ventana anterior cerrada');
        allure.endStep('passed');

        allure.startStep('Capturar el texto de la nueva ventana');
        const textoObtenido = await windowsPage.getNewWindowText(newPage);
        const newWindowHeading = newPage.getByRole('heading', { name: 'New Window' });
        await AllureHelper.captureScreenshot(newPage, 'Texto capturado de la nueva ventana', [newWindowHeading]);
        AllureHelper.attachment('Texto capturado', textoObtenido);
        allure.endStep('passed');

        allure.startStep('Imprimir el texto obtenido');
        windowsPage.printNewWindowText();
        AllureHelper.attachment('Texto obtenido de la nueva ventana', textoObtenido);
        allure.endStep('passed');

        allure.startStep('Validar que el mensaje mostrado debe ser "New Window"');
        expect(textoObtenido).not.toBeNull();
        expect(textoObtenido).toContain('New Window');
        await AllureHelper.captureScreenshot(newPage, `Validando el texto obtenido: ${textoObtenido}`, [newWindowHeading]);
        allure.endStep('passed');
    });
});
