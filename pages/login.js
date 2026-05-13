exports.LoginPage = class LoginPage{

    constructor(page){
        this.page = page

        this.username_textbox = page.getByRole('textbox', { name: 'Username' })
        this.password_textbox = page.getByRole('textbox', { name: 'Password' })
        this.login_button = page.getByRole('button', { name: ' Login' })
    

    }
    
    async gotoLoginPage(){
        await this.page.goto('https://the-internet.herokuapp.com/login');
        
    }
    
    
    async login(){
        await this.username_textbox.fill('tomsmith')
        await this.password_textbox.fill('SuperSecretPassword!')
        await this.login_button.click()
    }

    // OR USE THIS

    // enterUsername(){

    // }
    // enterPassword(){

    // }
    // clickOnLogin(){

    // }


}