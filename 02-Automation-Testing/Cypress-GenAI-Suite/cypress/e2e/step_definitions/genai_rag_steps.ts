import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import { GenAIChatPage } from '../../support/pages/GenAIChatPage';

const chatPage = new GenAIChatPage();

Given('the user opens the Enterprise GenAI Assistant', () => {
  chatPage.visit();
});

When('the user submits the prompt {string}', (prompt: string) => {
  chatPage.askPrompt(prompt);
});

When('the user submits an empty prompt', () => {
  chatPage.askPrompt('');
});

Then('the grounding status should be {string}', (expectedStatus: string) => {
  chatPage.getGroundingStatus().should('have.text', expectedStatus);
});

Then('the response should contain {string}', (fragment: string) => {
  chatPage.getResponse().should('contain.text', fragment);
});

Then('at least {int} retrieved RAG source citation should be displayed', (minCount: number) => {
  chatPage.getRagSources().should('have.length.at.least', minCount);
});
