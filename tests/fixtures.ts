/**
 * Fixtures personalizados para Playwright.
 * Combina Page Objects y Allure.
 *
 * @author Cristofer Nuñez
 * @version 1.0
 */
import { test as base } from '@playwright/test';
import { TinyMCEPage } from '../src/pageObjects/pages/TinyMCEPage';
import { NestedFramesPage } from '../src/pageObjects/pages/NestedFramesPage';
import { WindowsPage } from '../src/pageObjects/pages/WindowsPage';
import { AllureHelper } from '../src/utils/AllureHelper';
import { v4 as uuidv4 } from 'uuid';
import * as fs from 'fs';
import * as path from 'path';

type CustomFixtures = {
    tinyMCEPage: TinyMCEPage;
    nestedFramesPage: NestedFramesPage;
    windowsPage: WindowsPage;
    allure: typeof AllureHelper;
};

export const test = base.extend<CustomFixtures>({
    tinyMCEPage: async ({ page }, use) => {
        await use(new TinyMCEPage(page));
    },

    nestedFramesPage: async ({ page }, use) => {
        await use(new NestedFramesPage(page));
    },

    windowsPage: async ({ page, context }, use) => {
        await use(new WindowsPage(page, context));
    },

    allure: async ({ page }, use, testInfo) => {
        // Mapea el nombre de los suites de los tests
        const suiteNameMap: Record<string, string> = {
            'tinymce': 'TinyMCE',
            'nested-frames': 'Nested Frames',
            'windows': 'Windows'
        };
        
        // Obtiene el nombre del archivo sin extension
        const filePath = testInfo.file || '';
        const normalizedPath = filePath.replace(/\\/g, '/');
        const fileName = normalizedPath.split('/').pop()?.replace('.spec.ts', '') || '';
        const suiteName = suiteNameMap[fileName.toLowerCase()] || fileName || 'Tests';
        
        // Inicializa el test case para Allure
        const testCase = {
            uuid: uuidv4(),
            name: testInfo.title,
            suite: suiteName,
            start: Date.now()
        };
        
        AllureHelper.setCurrentTestCase(testCase);
        AllureHelper.clearSteps();

        try {
            await use(AllureHelper);
        } finally {
            // Finaliza el test case cuando el test termine
            const steps = AllureHelper.getSteps();
            const isFailed = testInfo.status === 'failed';
            
            const testResult = {
                uuid: testCase.uuid,
                name: testCase.name,
                historyId: testCase.uuid,
                fullName: `${testCase.suite}: ${testCase.name}`,
                labels: [
                    { name: 'package', value: 'tests' },
                    { name: 'testClass', value: 'Playwright' },
                    { name: 'testMethod', value: testCase.name },
                    { name: 'suite', value: testCase.suite }
                ],
                links: [],
                status: isFailed ? 'failed' : 'passed',
                statusDetails: isFailed ? {
                    message: testInfo.error?.message || 'Test failed',
                    trace: testInfo.error?.stack || ''
                } : undefined,
                stage: 'finished',
                steps: steps.map(step => ({
                    uuid: step.uuid,
                    name: step.name,
                    status: step.status,
                    stage: step.stage,
                    start: step.start,
                    stop: step.stop || Date.now(),
                    attachments: (step.attachments || []).map(({ uuid, name, source, type }: any) => ({
                        uuid, name, source, type
                    })),
                    steps: step.steps || []
                })),
                attachments: [],
                start: testCase.start,
                stop: Date.now()
            };

            const allureResultsDir = path.join(process.cwd(), 'allure-results');
            if (!fs.existsSync(allureResultsDir)) {
                fs.mkdirSync(allureResultsDir, { recursive: true });
            }

            fs.writeFileSync(
                path.join(allureResultsDir, `${testCase.uuid}-result.json`),
                JSON.stringify(testResult, null, 2),
                'utf-8'
            );
        }
    },
});

export { expect } from '@playwright/test';
