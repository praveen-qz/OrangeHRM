---
id: admin-employment-status-list
title: 'Employment statuses list is displayed'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Admin > Job > Employment Status'
    expected: 'The Employment Status page is shown'
  - action: 'Check the list'
    expected: 'Statuses are listed'
tags:
  - regression
  - admin
  - web
target: web
priority: p2
---
