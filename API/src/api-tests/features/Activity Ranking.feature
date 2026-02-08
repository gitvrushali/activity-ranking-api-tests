@api
Feature: Activity Ranking API

  Scenario:  Validate activity ranking for a valid city
    Given the Activity Ranking API is available
    And the weather service is available
    When I send a GET request to "/activity-ranking" with city "London"
    Then the response status code should be 200
    And the response should contain 7 days of activity data
    And each day should include a date
    And each day should include an activity name
    And each activity should include a rank
    And each activity should include a reasoning message
