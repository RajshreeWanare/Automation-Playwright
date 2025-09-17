import {test, expect} from 'playwright/test'
test('title', async ({page})=>{
    await page.goto("https://practicetestautomation.com/")
    console.log("web launched")
    await page.locator("//a[text()='Practice']")
    console.log("practice clicked")
    await page.locator("//a[text()='Test Login Page']")
    console.log("Test login link clicked")
    await page.locator("#username")
    console.log("username clicked")
})