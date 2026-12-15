Cypress.Commands.add("loginByApi", (email, password) => {
  const apiUrl = Cypress.expose("apiUrl");

  return cy
    .request({
      method: "POST",
      url: `${apiUrl}/auth/login`,
      body: { email, password },
    })
    .then((response) => {
      expect(response.status).to.eq(200);
      const { token, user } = response.body.data;

      cy.visit("/", {
        onBeforeLoad(win) {
          win.localStorage.setItem("marketplace_tani_token", token);
          win.localStorage.setItem("marketplace_tani_user", JSON.stringify(user));
        },
      });

      return cy.wrap({ token, user });
    });
});

Cypress.Commands.add("getAuthToken", (email, password) => {
  const apiUrl = Cypress.expose("apiUrl");

  return cy
    .request({
      method: "POST",
      url: `${apiUrl}/auth/login`,
      body: { email, password },
    })
    .then((response) => {
      expect(response.status).to.eq(200);
      return response.body.data.token;
    });
});

Cypress.Commands.add("clearBuyerCart", (token) => {
  const apiUrl = Cypress.expose("apiUrl");

  return cy
    .request({
      method: "GET",
      url: `${apiUrl}/cart`,
      headers: { Authorization: `Bearer ${token}` },
      failOnStatusCode: false,
    })
    .then((response) => {
      const items = response.body?.data?.items || [];
      items.forEach((item) => {
        cy.request({
          method: "DELETE",
          url: `${apiUrl}/cart/items/${item.id}`,
          headers: { Authorization: `Bearer ${token}` },
          failOnStatusCode: false,
        });
      });
    });
});

Cypress.Commands.add("getTestOtp", (email, purpose = null) => {
  const apiUrl = Cypress.expose("apiUrl");
  const query = purpose
    ? `email=${encodeURIComponent(email)}&purpose=${encodeURIComponent(purpose)}`
    : `email=${encodeURIComponent(email)}`;

  return cy
    .request({
      method: "GET",
      url: `${apiUrl}/auth/test-otp?${query}`,
    })
    .then((response) => {
      expect(response.status).to.eq(200);
      return response.body.data.otp;
    });
});
