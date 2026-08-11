module.exports = {
  default: {
    require: ['support/**/*.js', 'step-definitions/**/*.js'],
    format: ['summary', 'progress-bar', 'html:reports/cucumber-report.html'],
    paths: ['features/**/*.feature'],
  },
};
