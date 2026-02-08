import { setWorldConstructor } from '@cucumber/cucumber';
import { APIResponse } from '@playwright/test';

export class CustomWorld {
  response!: APIResponse;
  responseBody: any;
  city!: string;
}

setWorldConstructor(CustomWorld);
