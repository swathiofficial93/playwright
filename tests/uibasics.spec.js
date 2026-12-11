const {test,expect} =require("@playwright/test");
test.describe.configure({mode:"parallel"});//if we need serial , replace here with serial.
//default also normal run like default behavior.
//This is an older method of writing testcases
//This is an empty testcase
test("first playwright test",async function(){
});
//
test("@web brower context playwright test",async({browser})=>{ //this is a fixture.
const context=await browser.newContext();//this is method to use context object creation    
const page=await context.newPage();//this is method to use page object creation with context object
//Refer to new tab in browser
await page.goto("https://www.google.com");
console.log(await page.title());
await page.goto("https://www.saucedemo.com/");
await page.locator("#user-name").fill("standarduser");
await page.locator("#password").fill("secret_sauce");
await page.locator("#login-button").click()
console.log(await page.locator(".error-message-container.error").textContent())
//Assertions
await expect(page.locator(".error-message-container.error")).toHaveText("Epic sadface: Username and password do not match any user in this service")
await expect(page.locator(".error-message-container.error")).toContainText("Epic sadface:")
const username=page.locator("#user-name")
const login=page.locator("#login-button")
await username.fill("")
await username.fill("standard_user")
await login.click()
console.log(await page.locator(".inventory_item_name").first().textContent())//first element-multiple element with same class name
console.log(await page.locator(".inventory_item_name").nth(1).textContent())//nth element-2nd element
console.log(await page.locator(".inventory_item_name").last().textContent())
console.log(await page.locator(".inventory_item_name").allTextContents())//To print all elements
const product = page.locator(".inventory_item_name")
const count=await product.count()
const productName="Sauce Labs Backpack"
for(let i=0;i<count;i++)
{
    if(await product.nth(i).textContent()===productName)// === means it should be exactly same 
    {
    await page.locator(".inventory_item").nth(i).locator("text=Add to cart").click()//chaining
    break
    }
}
await page.pause()
});
 //Loose equality- 10=="10"--> is true
 //Strict equality -10==="10"--> is false
test("page playwright test",async({page})=>{
    await page.goto("https://www.google.com");
    console.log(await page.title());
    await expect(page).toHaveTitle("Google");
    await page.pause();
})

//Next testcase
test("ui contols",async({page})=>{
await page.goto("https://selenium.qabible.in/index.php")
await page.locator(".nav-item").nth(1).click()
await page.locator(".list-group-item").nth(1).click()
await page.locator("#gridCheck").check() //here click or check we can give
expect(await page.locator("#gridCheck").isChecked()).toBeTruthy() //toBechecked also we can give
await page.locator(".list-group-item").nth(2).click()
await page.locator("#inlineRadio1").check() //here click() also we can give
await page.locator("#inlineRadio24").check()
await expect(page.locator("#inlineRadio24")).toBeChecked()
//await page.locator(".list-group-item").nth(3).click() // This is not worked so used xpath below
await page.locator("//a[normalize-space()='Select Input']").click()
await page.locator("#single-input-field").selectOption("Red")
await expect(page.locator("#single-input-field")).toHaveValue("Red")
await page.locator("//a[normalize-space()='Form Submit']").click()
await page.locator("#validationCustom01").fill("Swathi")
await page.locator("#validationCustom02").fill("Krishna")
await page.locator("#validationCustomUsername").fill("swathi1993")
await page.locator("#validationCustom03").fill("Kochi")
await page.locator("#validationCustom04").fill("Kerala")
await page.locator("#validationCustom05").fill("683513")
await page.locator("#invalidCheck").check()
await page.locator(".btn.btn-primary").click()
await expect(page.locator("#message-one")).toHaveText("Form has been submitted successfully!")
await page.locator(".list-group-item").nth(0).click()
await page.locator("#single-input-field").fill("Hello World")
await page.locator("#button-one").click()
await expect(page.locator("#message-one")).toHaveText("Your Message : Hello World")
//await page.pause()//debug mode

})
//Child window and new tab

test("child window and new tab",async({browser})=>{
const context=await browser.newContext()
const page=await context.newPage()
await page.goto("https://www.google.com")
//Child object creation
//2 ways of opening tabs
const [newpage]=await Promise.all([
context.waitForEvent('page'),
page.evaluate(()=>window.open("https://www.saucedemo.com"))
])
const newTab=await context.newPage()
await newTab.goto("https://www.github.com")
console.log("child window and new tab opened successfully")
//await page.pause()
})

//code generated using codegen 
//npx playwright codegen https://www.saucedemo.com
test('test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="login-credentials-container"]').click();
  await page.locator('body').press('ControlOrMeta+c');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.locator('[data-test="checkout"]').click();
  await page.locator('[data-test="firstName"]').click();
  await page.locator('[data-test="firstName"]').fill('swathi');
  await page.locator('[data-test="lastName"]').click();
  await page.locator('[data-test="lastName"]').fill('krishna');
  await page.locator('[data-test="postalCode"]').click();
  await page.locator('[data-test="postalCode"]').fill('683513'); 
  await page.locator('[data-test="continue"]').click();
  await page.locator('[data-test="finish"]').click();
});

//Special locators
test('Special Locators',async({page})=>{
await page.goto("https://selenium.qabible.in/index.php")
await page.getByRole("link",{name:"Input Form"}).click()
await page.getByRole("link",{name:"Checkbox Demo"}).click()
await page.getByLabel("Click on this check box").check()
await page.getByRole("link",{name:"Radio Buttons Demo"}).click()
await page.getByLabel("45 to 60").check()
await page.getByRole("link",{name:"Select Input"}).click()
await page.getByLabel("Select Color").selectOption("Red")
await page.getByRole("link",{name:"Form Submit",exact: true }).click()
await page.getByPlaceholder("First name").fill("Swathi")
await page.getByPlaceholder("Last name").fill("Krishna")
await page.getByPlaceholder("Username").fill("swathi1993")
await page.getByPlaceholder("City").fill("Kochi")
await page.getByPlaceholder("State").fill("Kerala")
await page.getByPlaceholder("Zip").fill("683513")
await page.getByLabel("Agree to terms and conditions").check()
await page.getByRole("button",{name:"Submit form"}).click()
await expect(page.getByText("Form has been submitted successfully!")).toBeVisible()
await page.getByRole("link",{name:"Simple Form Demo"}).click()
await page.getByPlaceholder("Message").fill("Hello World")
await page.getByRole("button",{name:"Show Message"}).click()
await expect(page.getByText("Your Message : Hello World")).toBeVisible()

//await page.pause()
})

//Calendar Validation
const year=1997
const month=11
const date=12
test("calendar Validation",async({page})=>{
await page.goto("https://selenium.qabible.in/index.php")
await page.getByRole("link",{name:"Date Pickers"}).click()
await page.getByRole("link",{name:"Bootstrap Date Picker"}).click()
await page.locator("#single-input-field").click()
await page.locator(".datepicker-days th.datepicker-switch").click()
await page.locator(".datepicker-months th.datepicker-switch").click()
while(true)
{
  const currentdecade=await page.locator(".datepicker-years th.datepicker-switch").textContent()//range of years
  const startdecade=parseInt(currentdecade.split("-")[0])//split method always give result as array, 0th element will be a string so we have used paeseInt
  if(year>=startdecade&&year<=startdecade+9)
  {
    break;
  }
if(year<startdecade){
  await page.locator(".datepicker-years th.prev").click()
}
else{
  await page.locator(".datepicker-years th.next").click()  
}
}
await page.getByText(year.toString(),{exact:true}).click()
await page.locator(".month").nth(month-1).click()
await page.getByText(date.toString(),{exact:true}).click()
//await page.pause()
})