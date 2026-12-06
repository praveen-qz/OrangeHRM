---
id: leave-period-config
title: 'Leave period page loads'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Leave > Configure > Leave Period'
    expected: 'The Leave Period form is shown'
  - action: 'Check the fields'
    expected: 'Start month and start date fields are visible'
tags:
  - regression
  - leave
  - web
target: web
priority: p2
---
