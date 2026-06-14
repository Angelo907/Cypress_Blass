import LoginPage from "./Login.page";

class ProductPage{
    products = () => cy.get("[data-test='inventory-item-button']");
    
    open(){
        LoginPage.open();
        LoginPage.rellenarFormulario("standard_user","secret_blass_academy");
    }

    public abrirDetalleProducto(nameProduct: string) {
        cy.contains(
            "[data-test='inventory-item-name']",
            nameProduct,
            { timeout: 3000 }
        ).click();
    }
                                    
   
    public seleccionarProductos(){
        this.products().each(($el) =>{
            cy.wrap($el).click()
        })
    }
}

export default new ProductPage();