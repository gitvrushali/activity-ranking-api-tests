import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { ActivityService } from '../../services/activity-service';

const activityService = new ActivityService();
let apiResult: any;

Given('the Activity Ranking API is available', async function () {
  const city = 'London';
  const url = `https://api.test.com/activity-ranking?city=${city}`;

  this.attach(`🌐 Health Check URL: ${url}`, 'text/plain');

  const result = await activityService.getActivityRanking(city);
  expect(result.status).toBe(200);
});

Given('the weather service is available', async function () {
  const city = 'Tokyo';
  const url = `https://api.test.com/activity-ranking?city=${city}`;

  this.attach(`🌦 Weather Service Check URL: ${url}`, 'text/plain');

  const result = await activityService.getActivityRanking(city);
  expect(result.status).toBe(200);
});

When(
  'I send a GET request to {string} with city {string}',
  async function (_endpoint: string, city: string) {
    const url = `https://api.test.com/activity-ranking?city=${city}`;

    //Attach request URL to report
    this.attach(`📤 Request URL: ${url}`, 'text/plain');

    apiResult = await activityService.getActivityRanking(city);

    //Attach response body to report 
    this.attach(
      `Response Body:\n${JSON.stringify(apiResult.body, null, 2)}`,
      'application/json'
    );
  }
);

Then('the response status code should be 200', function () {
  expect(apiResult.status).toBe(200);
});

Then('the response should contain 7 days of activity data', function () {
  expect(apiResult.body.activities.length).toBe(7);
});

Then('each day should include a date', function () {
  apiResult.body.activities.forEach((a: any) => {
    expect(a.date).toBeTruthy();
  });
});

Then('each day should include an activity name', function () {
  apiResult.body.activities.forEach((a: any) => {
    expect(a.activity).toBeTruthy();
  });
});

Then('each activity should include a rank', function () {
  apiResult.body.activities.forEach((a: any) => {
    expect(a.rank).toBeGreaterThanOrEqual(1);
    expect(a.rank).toBeLessThanOrEqual(10);
  });
});

Then('each activity should include a reasoning message', function () {
  apiResult.body.activities.forEach((a: any) => {
    expect(a.reason).toBeTruthy();
  });
});
