class Header{
    title = () => cy.get("[data-test='title']");
    cantidadProductos = () => cy.get("[data-test='cart-count-badge']");
}

export default new Header();