---
id: time-employee-attendance-records
title: 'Employee attendance records are displayed'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Time > Attendance > Employee Records'
    expected: 'The Employee Attendance Records page is shown'
  - action: 'Check the form'
    expected: 'A date field and View button are shown'
tags:
  - regression
  - time
  - web
target: web
priority: p2
---
