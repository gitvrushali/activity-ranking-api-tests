#---------------------------------UI Test Cases-------------------------------------------------

Feature: Activity Ranking API with City Autocomplete

  Background:
    Given the Activity Ranking API is available
    And the weather service is reachable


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
    When autocomplete suggestions are returned
    Then multiple "Paris" entries are shown with country identifiers

 
  # ACTIVITY RANKING VALIDATION
 
Scenario: Verify 7-day forecast data returned
    Given the user selects "Tokyo"
    When the activity ranking request is completed
    Then exactly 7 dates of activity data are returned

  Scenario: Ranking boundaries are respected
    Given the user selects "India"
    When activity rankings are displayed
    Then no activity rank is less than 1
    And no activity rank is greater than 10

  Scenario: Reasoning text is weather-based
    Given the user selects "Cape Town"
    When activity rankings are returned
    Then each activity includes a weather-related explanation

  Scenario: Indoor activities ranked higher during rain
    Given rainy weather is forecast for a selected city
    When rankings are generated
    Then Indoor Sightseeing has a higher rank than Outdoor Sightseeing

  Scenario: Skiing ranked higher during snowfall
    Given snowfall is forecast for a selected city
    When rankings are generated
    Then Skiing has one of the highest activity ranks

  
  # ERROR & FAILURE SCENARIOS

Scenario: Invalid city submitted manually
    Given the user enters an invalid city name "1234"
    When the activity ranking request is submitted
    Then the API returns an error response
    And the error message explains the invalid input

  Scenario: City with no weather data available
    Given the user selects a city with no forecast data
    When the ranking request is processed
    Then the system shows "Weather data unavailable"
    And the application remains usable

  Scenario: Weather API failure
    Given the weather service is unavailable
    When a user searches for a valid city
    Then the system displays "Weather service unavailable"
    And no crash occurs

  Scenario: Slow weather API response
    Given the weather service response is delayed
    When a user searches for a valid city
    Then a loading indicator is displayed
    And if timeout is exceeded a timeout message is shown

  Scenario: Partial weather data returned
    Given the weather API returns incomplete forecast data
    When activity rankings are generated
    Then the system handles missing values gracefully
    And displays available activity data only


  #  PERFORMANCE & STABILITY
  Scenario: Multiple rapid searches should not mix results
    Given the user searches "London"
    And immediately searches "Tokyo"
    And immediately searches "Paris"
    Then only results for "Paris" are displayed

  Scenario: Very long input should be handled safely
    Given the user pastes a 200-character string into the search box
    When the input is submitted
    Then the system validates the input
    And prevents backend failure

  
#-------------------------------API Test Cases--------------------------------------------

  Scenario: Get activity ranking for a valid city
  Given the Activity Ranking API is available
  And the weather service is available
  When I send a GET request to "/activity-ranking" with city "London"
  Then the response status code should be 200
  And the response should contain 7 days of activity data
  And each day should include a date
  And each day should include an activity name
  And each activity should include a rank
  And each activity should include a reasoning message

Scenario: Request activity ranking for an invalid city
  Given the Activity Ranking API is available
  When I send a GET request to "/activity-ranking" with city "FakeCity123"
  Then the response status code should be 400 or 404
  And the error message should be "City not found"
  And the system should not crash

Scenario: Request activity ranking without city parameter
  Given the Activity Ranking API is available
  When I send a GET request to "/activity-ranking" without a city parameter
  Then the response status code should be 400
  And the error message should be "City parameter is required"

Scenario: Request activity ranking with empty city parameter
  Given the Activity Ranking API is available
  When I send a GET request to "/activity-ranking" with city ""
  Then the response status code should be 400
  And a validation error message should be returned

Scenario: Request activity ranking for city with special characters
  Given the Activity Ranking API is available
  When I send a GET request to "/activity-ranking" with city "São Paulo"
  Then the response status code should be 200
  And activity data should be returned successfully
  And there should be no encoding issues

Scenario: Request activity ranking with numeric city input
  Given the Activity Ranking API is available
  When I send a GET request to "/activity-ranking" with city "12345"
  Then the response status code should be 400
  And an error message explaining invalid city format should be returned


Scenario: Request activity ranking with an extremely long city name
  Given the Activity Ranking API is available
  When I send a GET request with a city name longer than 1500 characters
  Then the response status code should be 400
  And a proper validation error should be returned
  And the system should not crash or timeout

Scenario: Handle weather service failure gracefully
  Given the Activity Ranking API is available
  And the weather service is unavailable
  When I request activity ranking for city "London"
  Then the response status code should be 500 or 503
  And the error message should be "Weather service unavailable"
  And the error should be handled gracefully



