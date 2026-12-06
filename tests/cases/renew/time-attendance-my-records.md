---
id: time-attendance-my-records
title: 'My attendance records page loads'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Time > Attendance > My Records'
    expected: 'The My Attendance Records page is shown'
  - action: 'Check the date field'
    expected: 'The date field is visible'
tags:
  - regression
  - time
  - web
target: web
priority: p2
---
