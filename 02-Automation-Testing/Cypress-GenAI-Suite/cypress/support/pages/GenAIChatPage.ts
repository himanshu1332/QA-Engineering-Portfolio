export class GenAIChatPage {
  visit(): void {
    cy.visit('/genai');
  }

  askPrompt(prompt: string): void {
    const input = cy.get('[data-testid="prompt-input"]').clear();
    if (prompt.length > 0) {
      input.type(prompt);
    }
    cy.get('[data-testid="ask-btn"]').click();
  }

  getResponse(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get('[data-testid="ai-response"]');
  }

  getGroundingStatus(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get('[data-testid="grounding-status"]');
  }

  getRagSources(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get('[data-testid="rag-sources"] li');
  }
}
