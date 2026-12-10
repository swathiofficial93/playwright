import { Locator, Page } from "@playwright/test"

const { expect } = require("@playwright/test")
export class Summary{
    page:Page
    item:Locator
    total:Locator
    finishBtn:Locator
    header:Locator
    constructor(page:Page){
        this.page= page
        this.item=page.locator(".inventory_item_name")
        this.total=page.locator(".summary_subtotal_label")
        this.finishBtn=page.locator("#finish")
        this.header=page.locator(".complete-header")
    }
    async verifySummary(){
        await this.item.waitFor()
        //Print item value
        console.log(await this.total.textContent())
        await expect(this.total).toBeVisible()
    }
    async clickFinish(){
     await this.finishBtn.click()  
     await expect(this.header).toHaveText("Thank you for your order!")
    }
}
//module.exports=Summary