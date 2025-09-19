import {test, expect}from '@playwright/test'
test("Select and validate the radio button and checkbox", async ({page})=>{
//lauch the url
    await page.goto("https://testautomationpractice.blogspot.com/")
    //select the radio button
    //click() -- click on the element
    //check() -- check the radio button or check box
    //uncheck() -- uncheck the check box
    //ischecked() -- to verify the radio button or check boc is checked or not
    await page.locator("#male").click()
    //assertion or validation --is really clicked or not
    await expect(page.locator("#male")).toBeChecked()
    await page.getByLabel("Tuesday", {exact:true}).check()
    await expect(page.getByLabel("Tuesday", {exact:true})).toBeChecked()
    //to uncheck the checkbox
    await page.getByLabel("Tuesday", {exact:true}).click()  //here we use click() or uncheck() method
    await expect(page.getByLabel("Tuesday", {exact:true})).not.toBeChecked()
})