---
id: time-employee-report
title: 'Employee time report form is displayed'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Time > Reports > Employee Reports'
    expected: 'The Employee Report page is shown'
  - action: 'Check the form'
    expected: 'An Employee Name field and View button are shown'
tags:
  - regression
  - time
  - web
target: web
priority: p2
---
