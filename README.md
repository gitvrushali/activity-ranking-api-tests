## What Is This Project About?

* The application allows a user to enter a city name, and the system:
* Fetches 7-day weather forecast data
* Applies business logic to decide which activities are best for each day
* Returns a ranked list of activities with a reason based on the weather

## What Does This Project Contain?
* This project contains both manual and automated testing for a feature called:
* Activity Ranking API – Weather-Based Recommendations

## QA Responcibility 

# At API Level
* I validated that:
*The correct weather data is used
* Activities are ranked logically (e.g., skiing higher on snowy days)
* The API handles invalid input properly
* Errors from the weather service don’t crash the system


## Tools & Technologies Used
* Programming Language - TypeScript
* Playwright -Test automation Tool
* VS Code – Code editor
* Node.js & npm – Used to run tests

##  Framework Design
* Feature Files – Written in Gherkin for clear business understanding
* Step Definitions – Glue code connecting scenarios to automation logic
* Page Objects – Encapsulate UI interactions (search, suggestions, etc.)
* API Layer – Handles requests to the Activity Ranking service
* Custom World – Shares data (API responses, page objects) across steps
* Hooks – Manages browser setup and teardown

## Dependencies
* npm install @playwright/test
* npm install @cucumber/cucumber
* npm install typescript
* npm install ts-node
* npm install dotenv
* npm install multiple-cucumber-html-reporter --save-dev
* npm install cucumber-html-reporter --save-dev
* npm install -D @types/node
* npm install

## To run the project 
* npm test - run all test 
* npm run test:ui  -run  UI test cases
* npm run test:api  - run API test cases
 * npm run report  - to get the report URL

## How AI Assisted in This Project

AI was used as a support tool during framework development. It helped with:

* Suggesting best practices for integrating Cucumber with Playwright

* Explaining complex topics such as:
   - Sharing data between steps using a Custom World
   - API validation strategies
    - Assisting in troubleshooting TypeScript typing and step definition issues
    - All AI suggestions were reviewed and adapted to ensure proper understanding and correctness.
    
    
## Omissions 
* Mocking of the external weather service
* Performance and load testing
* Mocking of the external weather service
* Performance and load testing
* Security testing
* Security testing

## & Trade-offs
* API Validation vs Full End-to-End UI Validation
* BDD (Cucumber) for Readability vs Simpler Test Structure
* Mocked/Assumed External Reliability vs Full Integration Control


