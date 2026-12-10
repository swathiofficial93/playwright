import { test } from "@playwright/test";
import { PoManager } from "../PagesTS/PoManager";
import { customtest } from "../utilsTS/testdata";
const testdata=JSON.parse(JSON.stringify(require("../utils/placeOrderTestData.json")))//Accessing Json data from json file
for(let data of testdata){
test(`end to end automation of shopping cart application using page object model in TypeScript for the product ${data.productName}`,async({page})=>{

const pomanager=new PoManager(page)
const firstname="swathi"
const lastname ="Krishna"
const pincode="683513"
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
await shipping.enterDetails(firstname,lastname,pincode)
await shipping.clickContinue()
//Summary object  creation
//const summary=new Summary(page)
const summary=pomanager.getSummary()
await summary.verifySummary()
await summary.clickFinish()
})
}
customtest("customized testcase",async({page,testDataForOrder})=>{
 const pomanager=new PoManager(page)
/*const firstname="swathi"
const lastname ="Krishna"
const pincode="683513"*/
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
await page.pause()  
})
