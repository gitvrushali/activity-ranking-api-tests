import { request, APIRequestContext, APIResponse } from '@playwright/test';
import { BASE_URL } from '../data/base-urls';
import { DEFAULT_HEADERS } from '../data/headers';
import { RequestParams } from './params';

export class ApiUtils {
  private requestContext!: APIRequestContext;

  async init() {
    this.requestContext = await request.newContext({
      baseURL: BASE_URL,
      extraHTTPHeaders: DEFAULT_HEADERS
    });
  }

  async get(params: RequestParams): Promise<APIResponse> {
    return this.requestContext.get(params.endpoint, {
      params: params.query
    });
  }

  async dispose() {
    await this.requestContext.dispose();
  }
}
