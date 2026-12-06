---
id: time-employee-timesheets
title: 'Employee timesheets page loads'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Time > Timesheets > Employee Timesheets'
    expected: 'The Employee Timesheets page is shown'
  - action: 'Check the search form'
    expected: 'Employee name field is visible'
tags:
  - regression
  - time
  - web
target: web
priority: p2
---
