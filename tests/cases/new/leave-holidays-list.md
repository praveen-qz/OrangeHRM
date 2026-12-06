---
id: leave-holidays-list
title: 'Holidays page loads'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Leave > Configure > Holidays'
    expected: 'The Holidays page is shown'
  - action: 'Check the list'
    expected: 'The list or "No Records Found" is shown'
tags:
  - regression
  - leave
  - web
target: web
priority: p2
---
