const{test,expect}=require("@playwright/test")
/*const Login = require("../Pages/Login")
const Dashboard = require("../Pages/Dashboard")
const Cart = require("../Pages/Cart")
const ShippingDetails = require("../Pages/ShippingDetails")
const Summary = require("../Pages/Summary")*/
const PoManager = require("../Pages/poManager")
const { customtest } = require("../utils/testData")
const testData=JSON.parse(JSON.stringify(require('../utils/placeOrderTestData.json')))
//here we have imported from json file using require keyword, and the json data conversion using stringify
for(let data of testData){ //Reading testdata one by one
test(`end to End Testing of shopping cart application using page object model for ${data.productName}`,async({page})=>{ //do not repeat productName
/*const username="standard_user"
const password="secret_sauce"
const productName="Sauce Labs Backpack"*/
const pomanager=new PoManager(page)
//Login object  creation
//const login=new Login(page)
const login=pomanager.getLogin()
await login.goTo();
await login.validLogin(data.username,data.password);
//Dashboard object  creation
//const dashboard=new Dashboard(page)
const dashboard=pomanager.getDashboard()
await dashboard.selectProduct(data.productName);
await dashboard.moveToCart();
//Cart object  creation
//const cart=new Cart(page)
const cart=pomanager.getCart()
await cart.validateCart()
await cart.clickCheckout()
//ShippingDetails object  creation
//const shipping=new ShippingDetails(page)
const shipping=pomanager.getShipping()
await shipping.enterDetails("swathi","krishna","683513")
await shipping.clickContinue()
//Summary object  creation
//const summary=new Summary(page)
const summary=pomanager.getSummary()
await summary.verifySummary()
await summary.clickFinish()
})
}
/*customtest("customized testcase",async({page,testDataForOrder})=>{ //here passing as fixtures
const pomanager=new PoManager(page)
//Login object  creation
//const login=new Login(page)
const login=pomanager.getLogin()
await login.goTo();
await login.validLogin(testDataForOrder.username,testDataForOrder.password);
//Dashboard object  creation
//const dashboard=new Dashboard(page)
const dashboard=pomanager.getDashboard()
await dashboard.selectProduct(testDataForOrder.productName);
await dashboard.moveToCart();
//Cart object  creation
//const cart=new Cart(page)
const cart=pomanager.getCart()
await cart.validateCart()
await cart.clickCheckout()
})*/
