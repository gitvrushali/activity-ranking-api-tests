import { request, APIRequestContext } from '@playwright/test';

export async function getActivityRanking(city: string) {
  const apiContext: APIRequestContext = await request.newContext({  // Here we are creating a Playwright API client that we will use to send HTTP requests.”
    baseURL: 'https://api.yoursite.com',
  });

  // Send GET request to activity ranking endpoint
  const response = await apiContext.get(`/activity-ranking?city=${city}`);

  // Optional: check status code
  if (!response.ok()) {
    throw new Error(`API request failed with status ${response.status()}`);
  }

  // Convert response body to JSON
  const data = await response.json();

  // Dispose context after request
  await apiContext.dispose();

  return data;
}

//Here we are creating a Playwright API client that we will use to send HTTP requests.”