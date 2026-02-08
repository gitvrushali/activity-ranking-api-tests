import { Page, APIRequestContext } from '@playwright/test';

export interface TestContext {
  page: Page;
  request: APIRequestContext;
  response?: any;
}

export const context: Partial<TestContext> = {};
