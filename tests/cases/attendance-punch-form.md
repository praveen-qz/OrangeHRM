---
id: attendance-punch-form
title: 'Attendance shows the punch form with date and time filled in'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
  - 'Do not punch in or out: the record is shared'
steps:
  - action: 'Open Time > Attendance > Punch In/Out'
    expected: 'Date and Time are filled with the current values, with a Note box and an In or Out button'
tags:
  - regression
  - time
  - web
target: web
priority: p2
---
