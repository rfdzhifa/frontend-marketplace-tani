describe("FE-M3: Farmer Profile", () => {
  const apiUrl = Cypress.expose("apiUrl");

  it("FE-M3-01 [Positif]: Buka detail produk Tomat -> klik nama/tautan kebun petani -> /farmers/:id", () => {
    cy.request(`${apiUrl}/products?search=Tomat`).then((res) => {
      const tomat = res.body.data.find((p) => p.name.includes("Tomat"));
      expect(tomat).to.exist;

      cy.visit(`/products/${tomat.id}`);
      cy.get('a[href^="/farmers/"]').first().click();

      cy.url().should("match", /\/farmers\/\d+/);
      cy.contains(tomat.name).should("be.visible");
    });
  });

  it("FE-M3-02 [Positif]: Login Seller -> buka /seller/farm-profile -> ubah deskripsi kebun -> Simpan", () => {
    cy.loginByApi("petani.budi@seed.local", "rahasia123");

    cy.visit("/seller/farm-profile");
    cy.get("textarea")
      .first()
      .clear()
      .type("Kebun sayur segar organik Lembang.");
    cy.contains("button", /Simpan/i).click();
  });
});
