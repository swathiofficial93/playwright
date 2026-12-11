const {test,expect}=require("@playwright/test")
test("Special Locators",async({page})=>{
await page.goto("https://www.saucedemo.com/")
await page.getByPlaceholder("Username").fill("standard_user")
await page.getByPlaceholder("Password").fill("secret_sauce")
await page.getByRole("button",{name:"Login"}).click()
await page.getByText("Products").first().waitFor()
console.log(await page.locator(".inventory_item_name").allTextContents())// Used same
//dont use below commented
/*await page.getByRole("button",{name:"Add to cart"}).first().click()
await page.getByLabel("Cart, 1 items").click()
await expect(page.getByLabel("Sauce Labs Backpack")).toBeVisible()*/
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
/*await page.locator(".inventory_item_name").waitFor()
await expect(page.locator(".inventory_item_name")).toBeVisible()*/
//modified
await expect(page.locator(".inventory_item_name").first()).toBeVisible()


await page.getByRole("button",{name:"Checkout"}).click()
await page.getByPlaceholder("First Name").fill("Swathi")
await page.getByPlaceholder("Last Name").fill("Krishna")
await page.getByPlaceholder("Zip/Postal Code").fill("683513")
await page.getByRole("button",{name:"Continue"}).click()
console.log(await page.locator(".summary_subtotal_label").textContent())//used same
await expect(page.locator(".summary_subtotal_label")).toBeVisible()//used same
await page.getByRole("button",{name:"Finish"}).click()
await expect(page.getByText("Thank you for your order!")).toBeVisible()
//await page.pause()
})