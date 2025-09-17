import{test, expect} from '@playwright/test'
test('title', async ({page})=>{
    await page.goto('https://playwright.dev/')
    await console.log("web launched")
    await page.getByRole('link', {name: 'Get started'}).click;
    await console.log("login link clicked")
})
