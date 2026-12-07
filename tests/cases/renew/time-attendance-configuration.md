---
id: time-attendance-configuration
title: 'Attendance configuration is displayed'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Time > Attendance > Configuration'
    expected: 'The Attendance Configuration page is shown'
  - action: 'Check the options'
    expected: 'Configuration toggles and a Save button are shown'
tags:
  - regression
  - time
  - web
target: web
priority: p2
---
