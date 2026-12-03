---
id: my-timesheet-view
title: 'My Timesheet shows the current week'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Time > Timesheets > My Timesheets'
    expected: 'A week from Monday to Sunday is shown with Project, Activity and Total columns'
  - action: 'Look below the table'
    expected: 'The timesheet status is shown'
tags:
  - regression
  - time
  - web
target: web
priority: p2
---
