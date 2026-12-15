describe("FE-M8: Seller Dashboard", () => {
  it("FE-M8-01 [Positif]: Login Seller -> buka /seller/dashboard dan /seller/products", () => {
    cy.loginByApi("petani.budi@seed.local", "rahasia123");

    cy.visit("/seller/dashboard");
    cy.url().should("include", "/seller/dashboard");

    cy.visit("/seller/products");
    cy.url().should("include", "/seller/products");
  });

  it("FE-M8-02 [Positif]: Login Seller -> buka /seller/orders -> lihat pesanan masuk (SEED-ORD-*)", () => {
    cy.loginByApi("petani.budi@seed.local", "rahasia123");

    cy.visit("/seller/orders");
    cy.contains(/SEED-ORD-/i).should("be.visible");
  });

  it("FE-M8-03 [Negatif]: Login Buyer -> akses langsung /seller/dashboard dialihkan oleh ProtectedRoute", () => {
    cy.loginByApi("pembeli.andi@seed.local", "rahasia123");

    cy.visit("/seller/dashboard");
    cy.url().should("not.include", "/seller/dashboard");
  });
});
