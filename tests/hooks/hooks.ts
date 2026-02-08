import {
  Before,
  After,
  setDefaultTimeout,
  setWorldConstructor,
  World
} from '@cucumber/cucumber';
import { chromium, Browser } from '@playwright/test';
import { Page } from '@playwright/test';
import { SearchPage } from '../pages/Activity-rankingPage';

setDefaultTimeout(60 * 1000);

type ScenarioResult = {
  result?: {
    status?: string;
  };
};


export class CustomWorld extends World {
  browser!: Browser;
  page!: Page;
  searchPage?: SearchPage;
  apiResponse?: any;
}

setWorldConstructor(CustomWorld);

/**Launch browser before each scenario*/

Before(async function (this: CustomWorld) {
  this.browser = await chromium.launch({ headless: false });
  const context = await this.browser.newContext();
  this.page = await context.newPage();
});

/*** Screenshot on failure + close browser*/

After(async function (this: CustomWorld, scenario: ScenarioResult) {
  if (scenario.result?.status === 'FAILED') {
    const screenshot = await this.page.screenshot({ fullPage: true });

    // attach exists at runtime, TS doesn't know its type
    await (this as any).attach(screenshot, 'image/png');
  }

  await this.browser.close();
});
