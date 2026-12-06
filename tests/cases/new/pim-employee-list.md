---
id: pim-employee-list
title: 'Employee list is displayed'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open PIM'
    expected: 'The Employee Information page is shown'
  - action: 'Check the results table'
    expected: 'Employee records are listed'
tags:
  - regression
  - pim
  - web
target: web
priority: p2
---
