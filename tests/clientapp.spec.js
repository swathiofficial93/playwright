const { test,expect } = require("@playwright/test");

test("@web clientapp login", async({page})=>{
await page.goto("https://www.saucedemo.com/") 
await page.locator("#user-name").fill("standard_user")
await page.locator("#password").fill("secret_sauce")
await page.locator("#login-button").click()


//await page.waitForLoadState("networkidle")
await page.locator(".inventory_item_name").first().waitFor()
console.log(await page.locator(".inventory_item_name").allTextContents())//Printed all contents
const product=page.locator(".inventory_item_name")//declared to a variable, here no need of await
const productName="Sauce Labs Backpack"
const count=await product.count()
for(let i=0;i<count;i++){
    if (await product.nth(i).textContent()===productName)
    {
        await page.locator(".inventory_item").nth(i).locator("text=Add to cart").click()//chaining
        break;
    }
}

await page.locator("#shopping_cart_container").click()


await page.locator(".inventory_item_name").nth(0).waitFor()
await expect(page.locator(".inventory_item_name").nth(0)).toBeVisible()
await page.locator("#checkout").click()

await page.locator("#first-name").fill("Swathi")
await page.locator("#last-name").fill("Krishna")
await page.locator("#postal-code").fill("683513")

await page.locator("#continue").click()


await page.locator(".inventory_item_name").waitFor()
//Print item value
console.log(await page.locator(".summary_subtotal_label").textContent())
await expect(page.locator(".summary_subtotal_label")).toBeVisible()
await page.locator("#finish").click()


await expect(page.locator(".complete-header")).toHaveText("Thank you for your order!")
//await page.pause()
}) 
//To run debug mode
//npx playwright test clientapp.spec.js --debug
//To run UI mode
//npx playwright test --ui  

