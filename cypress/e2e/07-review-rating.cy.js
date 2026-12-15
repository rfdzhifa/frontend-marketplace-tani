describe("FE-M7: Review & Rating", () => {
  const apiUrl = Cypress.expose("apiUrl");

  beforeEach(() => {
    cy.loginByApi("pembeli.andi@seed.local", "rahasia123");
  });

  it("FE-M7-01 [Positif]: Pada order SELESAI -> buka form ulasan -> isi komentar & kirim ulasan", () => {
    cy.getAuthToken("pembeli.andi@seed.local", "rahasia123").then((token) => {
      cy.request({
        method: "GET",
        url: `${apiUrl}/orders?status=SELESAI&limit=50`,
        headers: { Authorization: `Bearer ${token}` },
      }).then((ordersRes) => {
        const completedOrder = ordersRes.body.data.find(
          (o) => o.status === "SELESAI",
        );
        expect(completedOrder).to.exist;

        cy.request({
          method: "GET",
          url: `${apiUrl}/orders/${completedOrder.id}`,
          headers: { Authorization: `Bearer ${token}` },
        }).then((detailRes) => {
          const firstItem = detailRes.body.data.items[0];
          expect(firstItem).to.exist;

          cy.visit(`/orders/${completedOrder.id}/review/${firstItem.productId}`);
          cy.get("textarea")
            .first()
            .type("Produk sangat segar dan pengiriman cepat.");
          cy.contains("button", /Kirim Ulasan/i).click();
        });
      });
    });
  });

  it("FE-M7-02 [Negatif]: Buka form ulasan -> klik Kirim Ulasan tanpa mengisi komentar/rating valid", () => {
    cy.getAuthToken("pembeli.andi@seed.local", "rahasia123").then((token) => {
      cy.request({
        method: "GET",
        url: `${apiUrl}/orders?status=SELESAI&limit=50`,
        headers: { Authorization: `Bearer ${token}` },
      }).then((ordersRes) => {
        const completedOrder = ordersRes.body.data.find(
          (o) => o.status === "SELESAI",
        );
        expect(completedOrder).to.exist;

        cy.request({
          method: "GET",
          url: `${apiUrl}/orders/${completedOrder.id}`,
          headers: { Authorization: `Bearer ${token}` },
        }).then((detailRes) => {
          const firstItem = detailRes.body.data.items[0];
          expect(firstItem).to.exist;

          cy.visit(`/orders/${completedOrder.id}/review/${firstItem.productId}`);
          cy.contains("button", /Kirim Ulasan/i).click();
          cy.url().should("include", "/review/");
        });
      });
    });
  });
});
