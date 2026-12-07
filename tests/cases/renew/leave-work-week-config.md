---
id: leave-work-week-config
title: 'Work week configuration is displayed'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Leave > Configure > Work Week'
    expected: 'The Work Week page is shown'
  - action: 'Check the form'
    expected: 'A day type field is shown for each weekday'
tags:
  - regression
  - leave
  - web
target: web
priority: p2
---
