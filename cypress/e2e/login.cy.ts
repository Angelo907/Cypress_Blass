import LoginPage from "../page/Login.page"

describe('Login', () => {
    beforeEach(() => {
        LoginPage.open();
    });

  it('Inicio de Sesión: credenciales validas', () => {
    LoginPage.logo().should("be.visible")
    LoginPage.rellenarFormulario("standard_user","secret_blass_academy")
    
  });
})