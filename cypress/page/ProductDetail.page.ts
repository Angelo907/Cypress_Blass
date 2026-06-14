import ProductPage from "./Product.page";

class ProductDetail {
    buttonBack = () => cy.get("[data-test='back-to-products']", { timeout: 3000 });

    open(){
        ProductPage.open();
    }
    public clickRetroceder(){
        this.buttonBack().click();
    }
}

export default new ProductDetail();