@ui
Feature: Activity Ranking API with City Autocomplete

  Background:
    Given the Activity Ranking API is available
    And the weather service is reachable

  @smoke
  Scenario: valid city with autocomplete suggestions
    Given the user types "Lon" into the city search box
    When autocomplete suggestions are returned
    And the user selects "London"
    Then the system fetches 7-day weather data
    And the response includes ranked activities for each day
    And each activity has a rank between 1 and 10
    And each activity includes a reasoning message

  Scenario: user presses Enter after selecting suggestion
    Given the user types "Cape" into the city search box
    When autocomplete suggestions are returned
    And the user selects "Cape Town"
    And presses Enter
    Then activity rankings for 7 days are displayed

  Scenario: Case insensitive search
    Given the user types "lOnDoN" into the city search box
    When autocomplete suggestions are returned
    Then "London, UK" appears in the list

  Scenario: Special characters supported in city names
    Given the user types "São" into the city search box
    When autocomplete suggestions are returned
    Then cities containing "São" are displayed correctly

  Scenario: No autocomplete suggestions
    Given the user types "Xyzabc" into the city search box
    When no autocomplete suggestions are returned
    Then the user is informed that no matches were found

  Scenario: Empty input should not trigger suggestions
    Given the user focuses on the city search box
    When no characters are entered
    Then no autocomplete request is sent
    And no suggestions dropdown is shown

  Scenario: Special characters only
    Given the user types "@@@" into the city search box
    When no valid city suggestions exist
    Then a "No cities found" message is displayed
    And no API error occurs

  Scenario: Rapid typing updates suggestions correctly
    Given the user quickly types "L", "Lo", "Lon", "Lond"
    Then autocomplete suggestions update dynamically without UI lag

  Scenario: Duplicate city names are disambiguated
    Given the user types "Paris" into the city search box
    When autocomplete suggestions are returne
