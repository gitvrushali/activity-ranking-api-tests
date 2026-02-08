import { Page, Locator, expect } from '@playwright/test';

export class SearchPage {
  constructor(private page: Page) {}

  private searchInput = '#city-search';
  private suggestionItems = '.suggestion-item';
  private noResultMessage = 'text=No cities found';
  private activityCards = '.activity-card';

  async navigate() {
    await this.page.goto('projectwebsite');
  }

  async typeCity(city: string) {
    await this.page.fill(this.searchInput, city);
  }

  async pressEnter() {
    await this.page.keyboard.press('Enter');
  }

  getSuggestions(): Locator {
    return this.page.locator(this.suggestionItems);
  }

  async selectSuggestion(city: string) {
    await this.page.locator(this.suggestionItems, { hasText: city }).first().click();
  }

  async verifyNoSuggestionsMessage() {
    await expect(this.page.locator(this.noResultMessage)).toBeVisible();
  }

  getActivityCards(): Locator {
    return this.page.locator(this.activityCards);
  }
}
