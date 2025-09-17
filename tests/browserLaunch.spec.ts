import{test, expect} from '@playwright/test'
/*test("Browser fixture", async function({browser})
{
    const context = await browser.newContext()  //creates a new browser
    //creates the page
    const page = await context.newPage()  //creates a new page on browser context
    await page.goto("https://google.com")

    await page.waitForTimeout(1000)

    const page1 = await context.newPage()
    await page1.goto("https://facebook.com")

})
    */

test("Page fixture", async ({page}) => {
    await page.goto("https://linkedin.com")
})