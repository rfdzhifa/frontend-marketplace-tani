describe("FE-M2: Marketplace", () => {
  it("FE-M2-01 [Positif]: Buka Landing Page / -> Belanja Sekarang -> cari 'Tomat' -> detail produk", () => {
    cy.visit("/");
    cy.contains("Belanja Sekarang").first().click();
    cy.url().should("include", "/marketplace");

    cy.visit("/marketplace?search=Tomat");
    cy.contains('[role="button"]', /Tomat/i).first().click();

    cy.url().should("match", /\/products\/\d+/);
    cy.contains("button", /Tambah ke keranjang/i).should("be.visible");
  });

  it("FE-M2-02 [Positif]: Filter kategori 'Sayuran Daun' & urutkan 'Harga Terendah' di /marketplace", () => {
    cy.visit("/marketplace");

    cy.contains("button, a", "Sayuran Daun").first().click();
    cy.url().should("include", "category=sayuran");
    cy.contains("Kategori: Sayuran Daun").should("be.visible");

    cy.get("#catalog-sort").select("price_asc");
    cy.url().should("include", "sort=price_asc");
  });

  it("FE-M2-03 [Negatif]: Pencarian produk yang tidak ada menampilkan 'Menampilkan 0 produk'", () => {
    cy.visit("/marketplace?search=ProdukFiktifXYZ123");
    cy.contains(/Menampilkan\s+0\s+produk/i).should("be.visible");
  });
});
