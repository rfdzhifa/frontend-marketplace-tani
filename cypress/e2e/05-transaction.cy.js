describe("FE-M5: Transaction & Checkout", () => {
  const apiUrl = Cypress.expose("apiUrl");

  beforeEach(() => {
    cy.loginByApi("pembeli.andi@seed.local", "rahasia123").then(({ token }) => {
      cy.clearBuyerCart(token);
    });
  });

  it("FE-M5-01 [Positif]: Dari /cart berisi produk -> Lanjut ke Checkout -> Bayar Sekarang -> ringkasan pembayaran", () => {
    cy.getAuthToken("pembeli.andi@seed.local", "rahasia123").then((token) => {
      cy.request(`${apiUrl}/products?search=Tomat`).then((res) => {
        const tomat = res.body.data.find((p) => p.name.includes("Tomat"));
        expect(tomat).to.exist;

        cy.request({
          method: "POST",
          url: `${apiUrl}/cart/items`,
          headers: { Authorization: `Bearer ${token}` },
          body: { productId: tomat.id, quantity: 1 },
        });

        cy.intercept("GET", "**/api/v1/addresses").as("getAddresses");

        cy.visit("/cart");
        cy.contains("a, button", /Lanjut ke Checkout/i).first().click();
        cy.url().should("include", "/checkout");
        cy.wait("@getAddresses");
        cy.contains(/Utama|Gunakan alamat tersimpan|Rumah/i).should("be.visible");
        cy.get('input[type="radio"]').first().should("be.checked");

        cy.window().then((win) => {
          win.snap = {
            pay: (_token, options) => {
              options?.onSuccess?.({ transaction_status: "settlement" });
            },
          };
        });

        cy.contains("button", /Bayar Sekarang/i).should("be.enabled").click();
        cy.url({ timeout: 15000 }).should("include", "/checkout/result");
        cy.contains(/Pembayaran/i).should("be.visible");
      });
    });
  });

  it("FE-M5-02 [Negatif]: Login Buyer dengan keranjang kosong -> buka /checkout menampilkan state kosong", () => {
    cy.visit("/checkout");
    cy.contains(/Keranjang belanja masih kosong/i).should("be.visible");
  });
});
