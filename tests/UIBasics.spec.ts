import {test, expect} from '@playwright/test'
test("Fill and validate the textbox", async ({page})=>{
    //launch the uRL of an application
    //get for selenium, visit for cypress, goto for playwright --all url should be in string format with https://    
    await page.goto("https://practicetestautomation.com/practice-test-login/")
    //fill()--to fill the test box
    //or pressSequentially() -- we can use this method when we want to enter text/charactor or sp chara one by one (specially in dropdown)
    await page.locator("input#username").fill("student")
    //write asserion to make sure that the text is really filled or not (validation) with the help of 
    // toHaveValue() -- validate the value in the text box which we have entered
    await expect(page.locator("input#username")).toHaveValue("student")
    await page.getByLabel("Password").fill("Password123")
    await expect(page.getByLabel("Password")).toHaveValue("Password123")
    //Click on the submit button
    //Click() -- to click on the element
    await page.getByRole('button', {name: 'Submit'}).click()
    //for logged in successfully message validation
    //toBeVisible() -- to check the visibility of the element
    await expect(page.locator("h1.post-title")).toBeVisible()
    //toHaveText() -- to validate the locator have the text value as a text
    //toContainText() -- validate the element contains a text
    await expect(page.locator("h1.post-title")).toHaveText("Logged In Successfully")




})