describe("FE-M4: Shopping Cart", () => {
  const apiUrl = Cypress.expose("apiUrl");

  beforeEach(() => {
    cy.loginByApi("pembeli.andi@seed.local", "rahasia123").then(({ token }) => {
      cy.clearBuyerCart(token);
    });
  });

  it("FE-M4-01 [Positif]: Tambah Tomat ke keranjang -> buka /cart -> hapus item", () => {
    cy.request(`${apiUrl}/products?search=Tomat`).then((res) => {
      const tomat = res.body.data.find((p) => p.name.includes("Tomat"));
      expect(tomat).to.exist;

      cy.visit(`/products/${tomat.id}`);
      cy.contains("button", /Tambah ke keranjang/i).click();

      cy.visit("/cart");
      cy.contains(tomat.name).should("be.visible");

      cy.get('button[aria-label^="Hapus"]').first().click();
      cy.contains(/Keranjang belanja masih kosong/i).should("be.visible");
    });
  });

  it("FE-M4-02 [Negatif]: Produk stok habis (Bawang Merah) menampilkan badge 'Stok habis'", () => {
    cy.request(`${apiUrl}/products?search=Bawang`).then((res) => {
      const outOfStock = res.body.data.find((p) => p.stock === 0);
      expect(outOfStock).to.exist;

      cy.visit(`/products/${outOfStock.id}`);
      cy.contains(/Stok habis/i).should("be.visible");
      cy.contains("button", /Tambah ke keranjang/i).should("not.exist");
    });
  });
});
