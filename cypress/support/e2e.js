import "./commands";

afterEach(() => {
  const kode = Cypress.currentTest.title.split(" ")[0];
  cy.screenshot(kode, { capture: "runner", overwrite: true });
});
