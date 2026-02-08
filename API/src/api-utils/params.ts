export interface RequestParams {
  endpoint: string;
  query?: Record<string, string>;
  headers?: Record<string, string>;
}
