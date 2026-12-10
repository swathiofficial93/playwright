const { test,expect } = require("@playwright/test");

test("pop up validations",async({page})=>{
await page.goto("https://www.saucedemo.com/")
await expect(page.locator(".error-message-container.error")).toBeHidden()
await page.locator("#login-button").click()
await expect(page.locator(".error-message-container.error")).toBeVisible()
//await page.goto("https://selenium.qabible.in/index.php")
await page.goto("https://selenium.qabible.in/index.php", { waitUntil: "domcontentloaded" })
await page.getByRole("link",{name:"Alerts and Modals"}).click()
await page.getByRole("link",{name:"Javascript Alert"}).click()
//Alert
//Here before button click we need to give alert code
//here await not written, so first it will go to next line first, then come to here.
page.once("dialog",async dialog=>{
//await page.waitForTimeout(3000)//wait for 3 secs
await dialog.accept()//clicking ok
//await dialog.dismiss()//clicking cancel
})
await page.locator(".btn.btn-warning").click()
await page.getByRole("link",{name:"Others"}).hover()
//Frame
//await page.goto("https://demoqa.com/frames")

/*await page.goto("https://demoqa.com/frames", { waitUntil: "commit" })
const framepage=page.frameLocator("#frame1")
console.log(await framepage.locator("#sampleHeading").textContent())
await expect(framepage.locator("#sampleHeading")).toHaveText("This is a sample page")
//await page.goto("https://selenium.qabible.in/index.php")*/
//modified
await page.goto("https://demoqa.com/frames", { waitUntil: "commit" })
const framepage = page.frameLocator("#frame1")
await expect(framepage.locator("#sampleHeading")).toBeVisible()
console.log(await framepage.locator("#sampleHeading").textContent())
await expect(framepage.locator("#sampleHeading"))
       .toHaveText("This is a sample page")

await page.goto("https://selenium.qabible.in/index.php", { waitUntil: "domcontentloaded" })
await page.getByRole("link",{name:"Alerts and Modals"}).click()
await page.getByRole("link",{name:"Javascript Alert"}).click()
//prompt alert
//await page.getByRole("button",{name:"Click for Prompt Box"}).click()
/*page.once("dialog",async dialog=>{
await dialog.accept("hello swathi")
console.log(dialog.message())*/
//modified
page.once("dialog", async dialog => {
    console.log(dialog.message())
    await dialog.accept("hello swathi")
})
await page.getByRole("button",{name:"Click for Prompt Box"}).click()
//await page.pause()
})


//Screenshots
test("screenshot",async({page})=>{
await page.goto("https://www.saucedemo.com/")
await expect(page.locator(".error-message-container.error")).toBeHidden()
await page.locator("#login-button").click()
/*await page.locator(".error-message-container.error").screenshot({path:"error.png"})//taking the screenshot of the error message
await expect(page.locator(".error-message-container.error")).toBeVisible()*/
//modified
await expect(page.locator(".error-message-container.error")).toBeVisible()
await page.locator(".error-message-container.error").screenshot({path:"error.png"})
await page.screenshot({path:"error1.png"})//taking the screenshot of page
})

//Visual comparison-comparing with images
test("visual comparison",async({page})=>{
await page.goto("https://www.saucedemo.com/") 
expect(await page.screenshot()).toMatchSnapshot("saucedemo.png")
//it will compare page.screenshot with suacedemo.png, initially it will fail because saucedemo.png will not be there, then automatically pass.

})