---
id: time-customers-list
title: 'Customers list is displayed'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Time > Project Info > Customers'
    expected: 'The Customers page is shown'
  - action: 'Check the list'
    expected: 'The list or "No Records Found" is shown'
tags:
  - regression
  - time
  - web
target: web
priority: p2
---
