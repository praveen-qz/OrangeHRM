---
id: admin-job-categories-list
title: 'Job categories list is displayed'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Admin > Job > Job Categories'
    expected: 'The job categories table is shown'
  - action: 'Check the list'
    expected: 'At least one category row is shown'
tags:
  - regression
  - admin
  - web
target: web
priority: p2
---
