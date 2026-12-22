import { expect } from '@wdio/globals'

describe('Webbdriverio main page', () => {
    it('should should have correct title', async () => {
        await browser.url('https://webdriver.io');

        const title = await browser.getTitle()
        console.log(title);

        await expect(browser).toHaveTitle('Open source test automation for web, mobile and desktop apps | WebdriverIO')
    });
});

