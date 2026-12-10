class Login{
    constructor(page){
    this.page=page //page variable creation
    this.username=page.locator("#user-name")
    this.password=page.locator("#password")
    this.loginBtn=page.locator("#login-button")
    }
    async goTo(){
    await this.page.goto("https://www.saucedemo.com/") 
    }
    async validLogin(uname,pass){
    await this.username.fill(uname)
    await this.password.fill(pass)
    await this.loginBtn.click()
   
    }
}
module.exports=Login