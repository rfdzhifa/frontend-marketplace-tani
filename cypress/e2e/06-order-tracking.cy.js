describe("FE-M6: Order Tracking", () => {
  const apiUrl = Cypress.expose("apiUrl");

  beforeEach(() => {
    cy.loginByApi("pembeli.andi@seed.local", "rahasia123");
  });

  it("FE-M6-01 [Positif]: Buka /orders -> pilih order DIKIRIM (SEED-ORD-DIKIRIM-001) -> konfirmasi pesanan diterima -> SELESAI", () => {
    cy.getAuthToken("pembeli.andi@seed.local", "rahasia123").then((token) => {
      cy.request({
        method: "GET",
        url: `${apiUrl}/orders?status=DIKIRIM&limit=50`,
        headers: { Authorization: `Bearer ${token}` },
      }).then((ordersRes) => {
        const shippedOrder = ordersRes.body.data.find(
          (o) => o.nomorOrder === "SEED-ORD-DIKIRIM-001",
        );
        expect(shippedOrder).to.exist;

        cy.visit(`/orders/${shippedOrder.id}`);
        cy.contains("button", /Konfirmasi Pesanan Diterima/i).click();
        cy.get('[role="dialog"]').within(() => {
          cy.contains("button", /Ya, Pesanan Diterima/i).click();
        });
        cy.contains(/SELESAI/i).should("be.visible");
      });
    });
  });

  it("FE-M6-02 [Negatif]: Buka detail order DIBAYAR (SEED-ORD-DIBAYAR-001) -> tombol konfirmasi tidak ditampilkan", () => {
    cy.getAuthToken("pembeli.andi@seed.local", "rahasia123").then((token) => {
      cy.request({
        method: "GET",
        url: `${apiUrl}/orders?status=DIBAYAR&limit=50`,
        headers: { Authorization: `Bearer ${token}` },
      }).then((ordersRes) => {
        const paidOrder = ordersRes.body.data.find(
          (o) => o.nomorOrder === "SEED-ORD-DIBAYAR-001",
        );
        expect(paidOrder).to.exist;

        cy.visit(`/orders/${paidOrder.id}`);
        cy.contains("button", /Konfirmasi Pesanan Diterima/i).should(
          "not.exist",
        );
      });
    });
  });
});
