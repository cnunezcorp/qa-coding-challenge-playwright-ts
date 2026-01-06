import { test, expect } from '../../fixtures';
import { AllureHelper } from '../../../src/utils/AllureHelper';

test.describe('Nested Frames - Obtener Textos', () => {
    test('Obtener los textos de los distintos iframes', async ({ nestedFramesPage, page, allure }) => {

        allure.startStep('Navegar a la página de Nested Frames');
        await nestedFramesPage.navigate();
        await AllureHelper.captureScreenshot(page, 'Página Principal', nestedFramesPage.getMainFrameLocators());
        allure.endStep('passed');

        allure.startStep('Obtener el texto de todos los frames');
        await nestedFramesPage.extractAllFrameTexts();
        await AllureHelper.captureScreenshot(page, 'Se obtienen los textos de los frames', nestedFramesPage.getMainFrameLocators());
        allure.endStep('passed');

        allure.startStep('Imprimir los textos obtenidos');
        nestedFramesPage.printTexts();
        const textosStr = nestedFramesPage.getExtractedTexts().join(', ');
        AllureHelper.attachment('Textos obtenidos de los frames', textosStr);
        allure.endStep('passed');

        allure.startStep('Validar que se deberían haber obtenido textos de los frames correctamente');
        const textos = nestedFramesPage.getExtractedTexts();
        expect(textos).not.toBeNull();
        expect(textos.length).toBeGreaterThan(0);
        const textosStrValidacion = textos.join(', ');
        await AllureHelper.captureScreenshot(page, `Validación textos obtenidos: ${textosStrValidacion}`, nestedFramesPage.getMainFrameLocators());
        AllureHelper.attachment('Validando los textos obtenidos:', textosStrValidacion);
        allure.endStep('passed');
    });
});
