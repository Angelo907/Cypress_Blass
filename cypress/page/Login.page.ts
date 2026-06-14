class LoginPage{
    logo = () => cy.get(".login-logo");
    inputUsername = () => cy.get("[data-test='username']");
    inputPassword = () => cy.get("[data-test='password']");
    buttonLogin = () => cy.get("[data-test='login-button']");
    messageError = () => cy.get("[data-test='error']");

    open(){
        cy.visit("/");
    }

    public rellenarFormulario(user: string, password: string){
        this.inputUsername().type(user);
        this.inputPassword().type(password);
        this.buttonLogin().click();

    }
}


export default new LoginPage()