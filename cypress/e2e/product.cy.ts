import HeaderPage from "../page/Header.page";
import ProductPage from "../page/Product.page";

describe('Productos', () => {
    beforeEach(() => {
        ProductPage.open();
    });

  it('Validando el catalogo de productos', () => {
    HeaderPage.title().should("be.visible")
    ProductPage.seleccionarProductos()
    HeaderPage.cantidadProductos().should("be.visible")
    .and("have.text", "16")
    
  });
})