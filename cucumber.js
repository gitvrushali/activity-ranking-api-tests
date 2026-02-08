module.exports = {
  default: {
    requireModule: ['ts-node/register'],

    // Load ALL step definitions (UI + API)
    require: [
       'tests/support/**/*.ts', 
      'tests/steps/**/*.ts',
      'tests/hooks/**/*.ts',
      'API/src/api-tests/steps/**/*.ts',
      'API/src/api-tests/hooks/**/*.ts'
    ],

    // Load ALL feature files (UI + API)
    paths: [
      'tests/features/**/*.feature',
      'API/src/api-tests/features/**/*.feature'
    ],

    format: [
      'progress',
      'json:reports/cucumber-report.json'
    ],

    publishQuiet: true
  }
};
