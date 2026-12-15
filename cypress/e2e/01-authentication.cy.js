describe("FE-M1: Authentication", () => {
  it("FE-M1-01 [Positif]: Register Buyer baru -> /verify-otp -> verifikasi OTP valid dari test helper", () => {
    const uniqueEmail = `cypress.fe.${Date.now()}@test.local`;

    cy.visit("/register");
    cy.get("#register-name").type("Cypress Buyer");
    cy.get("#register-email").type(uniqueEmail);
    cy.get("#register-phone").type("081288887777");
    cy.get("#register-password").type("Password123");
    cy.contains("button", "Daftar").click();

    cy.url().should("include", "/verify-otp");

    cy.getTestOtp(uniqueEmail, "EMAIL_VERIFICATION").then((otp) => {
      cy.get('input[inputmode="numeric"]').each(($el, idx) => {
        cy.wrap($el).type(otp[idx]);
      });

      cy.contains("button", /Verifikasi Email/i).click();
      cy.url().should("not.include", "/verify-otp");
    });
  });

  it("FE-M1-02 [Negatif]: Memasukkan kode OTP salah (000000) menampilkan [role='alert'] & tetap di /verify-otp", () => {
    cy.visit("/verify-otp?email=pembeli.andi@seed.local");

    cy.get('input[inputmode="numeric"]').each(($el) => {
      cy.wrap($el).type("0");
    });

    cy.contains("button", /Verifikasi Email/i).click();
    cy.get('[role="alert"]').should("be.visible");
    cy.url().should("include", "/verify-otp");
  });

  it("FE-M1-03 [Negatif]: Login dengan input kosong, format email tidak valid, & password salah", () => {
    cy.visit("/login");

    cy.contains("button", "Masuk").click();
    cy.get("#login-email").should("have.attr", "aria-invalid", "true");
    cy.get("#login-password").should("have.attr", "aria-invalid", "true");

    cy.get("#login-email").type("bukan-email");
    cy.get("#login-password").type("rahasia123");
    cy.contains("button", "Masuk").click();
    cy.get("#login-email").should("have.attr", "aria-invalid", "true");

    cy.get("#login-email").clear().type("pembeli.andi@seed.local");
    cy.get("#login-password").clear().type("passwordSalah123");
    cy.contains("button", "Masuk").click();
    cy.contains('[role="alert"]', /Email atau password salah/i).should(
      "be.visible",
    );
  });

  it("FE-M1-04 [Positif]: Login dengan kredensial Buyer terverifikasi menyimpan token di localStorage & redirect", () => {
    cy.visit("/login");

    cy.get("#login-email").type("pembeli.andi@seed.local");
    cy.get("#login-password").type("rahasia123");
    cy.contains("button", "Masuk").click();

    cy.url().should("not.include", "/login");
    cy.window().then((win) => {
      expect(win.localStorage.getItem("marketplace_tani_token")).to.be.a(
        "string",
      );
    });
  });

  it("FE-M1-05 [Negatif]: Klik Daftar pada /register dengan seluruh field kosong menandai aria-invalid='true'", () => {
    cy.visit("/register");
    cy.contains("button", "Daftar").click();

    cy.get("#register-name").should("have.attr", "aria-invalid", "true");
    cy.get("#register-email").should("have.attr", "aria-invalid", "true");
    cy.get("#register-phone").should("have.attr", "aria-invalid", "true");
    cy.get("#register-password").should("have.attr", "aria-invalid", "true");
  });
});
