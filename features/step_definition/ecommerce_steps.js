const { Given, When, Then } = require("@cucumber/cucumber");
const PoManager = require("../../Pages/poManager");
const { chromium, expect } = require("@playwright/test");

Given('the username {string} And password {string},and click on the login button',async function (uname, pword) {

this.pomanager=new PoManager(this.page)//declaring as global variable
const login=this.pomanager.getLogin()
await login.goTo();
await login.validLogin(uname,pword);
});

When('the dashboard is displayed and the product {string} is added to cart,and click on the shopping cart icon',async function (productname) {
const dashboard=this.pomanager.getDashboard()
await dashboard.selectProduct(productname);
await dashboard.moveToCart();
});

Then('mycart is displayed and click on the checkout button', async function () {
const cart=this.pomanager.getCart()
await cart.validateCart()
await cart.clickCheckout()
});

When('the shipping details are entered and click on the continue button',async function () {
const shipping=this.pomanager.getShipping()
await shipping.enterDetails("swathi","krishna","683513")
await shipping.clickContinue()
});

Then('the cart summary is displayed', async function () {
this.summary=this.pomanager.getSummary()
await this.summary.verifySummary()
});

When('the finish button clicked', async function () {
await this.summary.clickFinish()
});

Then('the product is ordered and the message - Thank you for your order! is displayed', async function () {
await expect(this.page.locator(".complete-header")).toHaveText("Thank you for your order!")
});

Given('The wrong username {string} and password {string} and click on the login button',async function (uname, pword) {
await this.page.goto("https://www.google.com");
console.log(await this.page.title());
await this.page.goto("https://www.saucedemo.com/");
await this.page.locator("#user-name").fill(uname);
await this.page.locator("#password").fill(pword);
await this.page.locator("#login-button").click()
});

Then('Verify the error message that is displayed',async function () {
console.log(await this.page.locator(".error-message-container.error").textContent())
//Assertions
await expect(this.page.locator(".error-message-container.error")).toHaveText("Epic sadface: Username and password do not match any user in this service")
});
