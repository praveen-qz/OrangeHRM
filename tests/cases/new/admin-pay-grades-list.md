---
id: admin-pay-grades-list
title: 'Pay grades page loads'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Admin > Job > Pay Grades'
    expected: 'The Pay Grades page heading is shown'
  - action: 'Check the list'
    expected: 'The list or "No Records Found" is shown'
tags:
  - regression
  - admin
  - web
target: web
priority: p2
---
