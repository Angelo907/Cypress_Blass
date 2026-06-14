import HeaderPage from "../page/Header.page";
import ProductPage from "../page/Product.page";
import ProductDetailPage from "../page/ProductDetail.page";

describe('Productos', () => {
    beforeEach(() => {
        ProductDetailPage.open();
    });

  it.only('Validando el catalogo de productos', () => {
    HeaderPage.title().should("be.visible")
    ProductPage.abrirDetalleProducto("Borrador")
    ProductDetailPage.clickRetroceder()
    HeaderPage.title().should("be.visible")
    .and("have.text", "Productos")
    
    
  });
})