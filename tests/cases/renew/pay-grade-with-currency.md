---
id: pay-grade-with-currency
title: 'A pay grade accepts a currency only with a valid salary range'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Admin > Job > Pay Grades, click Add, enter a unique name and click Save'
    expected: '"Successfully Saved" is shown and the Currencies section appears'
  - action: 'Click Add under Currencies, pick a currency, enter a Minimum Salary higher than the Maximum Salary and click Save'
    expected: 'A validation message is shown and the currency is not added'
  - action: 'Correct the values so the minimum is lower than the maximum and click Save'
    expected: '"Successfully Saved" is shown and the currency row shows both amounts'
  - action: 'Delete the pay grade created by this test and confirm "Yes, Delete"'
    expected: '"Successfully Deleted" is shown and it is no longer listed'
tags:
  - regression
  - admin
  - web
target: web
priority: p1
---
