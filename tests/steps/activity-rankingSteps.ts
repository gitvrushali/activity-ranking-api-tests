import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../hooks/hooks';
import { SearchPage } from '../pages/Activity-rankingPage';
import { getActivityRanking } from '../api/activityApi';
import config from '../test-data/config.json';

Given('the Activity Ranking API is available', async function () {
  const data = await getActivityRanking(config.healthCheckCity);
  expect(data).toBeTruthy();
});

Given('the weather service is reachable', async function () {
  const res = await getActivityRanking(config.weatherCheckCity);
  expect(res).toBeTruthy();
});

Given('the user types {string} into the city search box', async function (this: CustomWorld, text: string) {
  this.searchPage = new SearchPage(this.page);
  await this.searchPage.navigate();
  await this.searchPage.typeCity(text);
});

When('autocomplete suggestions are returned', async function (this: CustomWorld) {
  await expect(this.searchPage!.getSuggestions().first()).toBeVisible();
});

When('the user selects {string}', async function (this: CustomWorld, city: string) {
  await this.searchPage!.selectSuggestion(city);
  this.apiResponse = await getActivityRanking(city);
});

When('presses Enter', async function (this: CustomWorld) {
  await this.searchPage!.pressEnter();
});

Then('{string} appears in the list', async function (this: CustomWorld, city: string) {
  await expect(this.searchPage!.getSuggestions()).toContainText(city);
});

Then('cities containing {string} are displayed correctly', async function (this: CustomWorld, text: string) {
  const suggestions = await this.searchPage!.getSuggestions().allTextContents();
  expect(suggestions.some(s => s.includes(text))).toBeTruthy();
});

Then('the user is informed that no matches were found', async function (this: CustomWorld) {
  await this.searchPage!.verifyNoSuggestionsMessage();
});

Then('no suggestions dropdown is shown', async function (this: CustomWorld) {
  await expect(this.searchPage!.getSuggestions()).toHaveCount(0);
});

Then('the system fetches 7-day weather data', async function (this: CustomWorld) {
  expect(this.apiResponse.daily).toBeDefined();
});

Then('the response includes ranked activities for each day', async function (this: CustomWorld) {
  expect(this.apiResponse.activities.length).toBeGreaterThan(0);
});

Then('exactly 7 dates of activity data are returned', async function (this: CustomWorld) {
  expect(this.apiResponse.activities.length).toBe(7);
});

Then('each activity has a rank between 1 and 10', async function (this: CustomWorld) {
  this.apiResponse.activities.forEach((a: any) => {
    expect(a.rank).toBeGreaterThanOrEqual(1);
    expect(a.rank).toBeLessThanOrEqual(10);
  });
});

Then('no activity rank is less than 1', async function (this: CustomWorld) {
  this.apiResponse.activities.forEach((a: any) =>
    expect(a.rank).toBeGreaterThanOrEqual(1)
  );
});

Then('no activity rank is greater than 10', async function (this: CustomWorld) {
  this.apiResponse.activities.forEach((a: any) =>
    expect(a.rank).toBeLessThanOrEqual(10)
  );
});

Then('each activity includes a reasoning message', async function (this: CustomWorld) {
  this.apiResponse.activities.forEach((a: any) => {
    expect(a.reason).toBeTruthy();
  });
});

Then('each activity includes a weather-related explanation', async function (this: CustomWorld) {
  this.apiResponse.activities.forEach((a: any) =>
    expect(a.reason.toLowerCase()).toMatch(/rain|sun|snow|cloud|wind|clear/)
  );
});

Then('Indoor Sightseeing has a higher rank than Outdoor Sightseeing', async function (this: CustomWorld) {
  const indoor = this.apiResponse.activities.find((a: any) => a.activity === 'Indoor Sightseeing');
  const outdoor = this.apiResponse.activities.find((a: any) => a.activity === 'Outdoor Sightseeing');
  expect(indoor.rank).toBeGreaterThan(outdoor.rank);
});

Then('Skiing has one of the highest activity ranks', async function (this: CustomWorld) {
  const skiing = this.apiResponse.activities.find((a: any) => a.activity === 'Skiing');
  expect(skiing.rank).toBeGreaterThanOrEqual(8);
});
Given('the user quickly types {string}, {string}, {string}, {string}', async function (this: CustomWorld, a: string, b: string, c: string, d: string) {
  this.searchPage = new SearchPage(this.page);
  await this.searchPage.navigate();

  await this.searchPage.typeCity(a);
  await this.searchPage.typeCity(b);
  await this.searchPage.typeCity(c);
  await this.searchPage.typeCity(d);
});

