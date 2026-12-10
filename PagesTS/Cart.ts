import { Locator, Page } from "@playwright/test"

const { expect } = require("@playwright/test")

export class Cart{
    page:Page
    item:Locator
    checkOutBtn:Locator
    constructor(page:Page){
        this.page=page
        this.item=page.locator(".inventory_item_name")
        this.checkOutBtn=page.locator("#checkout")

    }
    async validateCart(){
    /* await this.item.waitFor()
     await expect(this.item).toBeVisible()   */
     //modified
      await expect(this.item.first()).toBeVisible()
    }
    async clickCheckout(){
     await this.checkOutBtn.click()   
    }
}
//module.exports=Cart