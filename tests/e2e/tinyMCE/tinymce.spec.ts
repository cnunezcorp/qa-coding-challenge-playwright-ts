import { test, expect } from '../../fixtures';
import { Color } from '../../../src/constants/Color';
import { AllureHelper } from '../../../src/utils/AllureHelper';

test.describe('TinyMCE Editor - Edición de Texto', () => {
    test('Guardar y recuperar un texto con formato en color rojo', async ({ tinyMCEPage, page, allure }) => {
        let textoGuardado: string;

        allure.startStep('Navegar a la página de TinyMCE');
        await tinyMCEPage.navigate();
        await AllureHelper.captureScreenshot(page, 'Página Principal');
        allure.endStep('passed');

        allure.startStep('Borrar el texto existente en el editor');
        await tinyMCEPage.clearContent();
        await AllureHelper.captureScreenshot(page, 'Es borrado el texto del editor', [tinyMCEPage.editorBody]);
        allure.endStep('passed');

        allure.startStep('Escribir el texto en negritas');
        textoGuardado = tinyMCEPage.generateTextWithDateTime('Cristofer Nuñez');
        await tinyMCEPage.writeBoldText(textoGuardado);
        await AllureHelper.captureScreenshot(page, 'Texto escrito en negritas', [tinyMCEPage.editorBody]);
        allure.endStep('passed');

        allure.startStep('Centrar el texto');
        await tinyMCEPage.alignTextCenter();
        expect(await tinyMCEPage.isTextCentered()).toBe(true);
        await AllureHelper.captureScreenshot(page, 'El texto escrito es centrado', [tinyMCEPage.editorBody]);
        allure.endStep('passed');

        allure.startStep('Cambiar el color del texto a ROJO');
        await tinyMCEPage.changeTextColor(Color.ROJO);
        await AllureHelper.captureScreenshot(page, 'Color del texto cambiado a ROJO', [tinyMCEPage.editorBody]);
        allure.endStep('passed');

        allure.startStep('Guardar y obtener el texto del editor');
        textoGuardado = await tinyMCEPage.getVisibleText();
        allure.endStep('passed');

        allure.startStep('Validar que el texto es guardado correctamente en una variable');
        expect(textoGuardado).not.toBeNull();
        expect(textoGuardado).not.toBe('');
        AllureHelper.attachment(`Información del texto guardado: ${textoGuardado}`, textoGuardado);
        allure.endStep('passed');

        allure.startStep('Validar que el texto escrito se encuentra almacenado en la variable');
        expect(textoGuardado).not.toBeNull();
        expect(textoGuardado).not.toBe('');
        console.log('Texto guardado en la variable: ' + textoGuardado);
        await AllureHelper.captureScreenshot(page, `Validación del texto guardado en la variable: ${textoGuardado}`, [tinyMCEPage.editorBody]);
        AllureHelper.attachment('Texto almacenado en la variable', textoGuardado);
        allure.endStep('passed');
    });

    test('Guardar y recuperar un texto con formato distinto al color rojo', async ({ tinyMCEPage, page, allure }) => {
        let textoGuardado: string;

        allure.startStep('Navegar a la página de TinyMCE');
        await tinyMCEPage.navigate();
        await AllureHelper.captureScreenshot(page, 'Página Principal');
        allure.endStep('passed');

        allure.startStep('Borrar el texto existente en el editor');
        await tinyMCEPage.clearContent();
        await AllureHelper.captureScreenshot(page, 'Es borrado el texto del editor', [tinyMCEPage.editorBody]);
        allure.endStep('passed');

        allure.startStep('Escribir el texto en negritas');
        textoGuardado = tinyMCEPage.generateTextWithDateTime('Color incorrecto');
        await tinyMCEPage.writeBoldText(textoGuardado);
        await AllureHelper.captureScreenshot(page, 'Texto escrito en negritas', [tinyMCEPage.editorBody]);
        allure.endStep('passed');

        allure.startStep('Centrar el texto');
        await tinyMCEPage.alignTextCenter();
        expect(await tinyMCEPage.isTextCentered()).toBe(true);
        await AllureHelper.captureScreenshot(page, 'El texto escrito es centrado', [tinyMCEPage.editorBody]);
        allure.endStep('passed');

        allure.startStep('Cambiar el color del texto a AZUL');
        await tinyMCEPage.changeTextColor(Color.AZUL);
        await AllureHelper.captureScreenshot(page, 'Color del texto cambiado a AZUL', [tinyMCEPage.editorBody]);
        allure.endStep('passed');

        allure.startStep('Guardar y obtener el texto del editor');
        textoGuardado = await tinyMCEPage.getVisibleText();
        allure.endStep('passed');

        allure.startStep('Validar que el texto es guardado correctamente en una variable');
        expect(textoGuardado).not.toBeNull();
        expect(textoGuardado).not.toBe('');
        AllureHelper.attachment(`Información del texto guardado: ${textoGuardado}`, textoGuardado);
        allure.endStep('passed');

        allure.startStep('Validar que el texto escrito se encuentra almacenado en la variable');
        expect(textoGuardado).not.toBeNull();
        expect(textoGuardado).not.toBe('');
        console.log('Texto guardado en la variable: ' + textoGuardado);
        await AllureHelper.captureScreenshot(page, `Validación del texto guardado en la variable: ${textoGuardado}`, [tinyMCEPage.editorBody]);
        AllureHelper.attachment('Texto almacenado en la variable', textoGuardado);
        allure.endStep('passed');
    });
});
