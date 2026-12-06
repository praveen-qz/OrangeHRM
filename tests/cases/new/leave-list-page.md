---
id: leave-list-page
title: 'Leave list page loads'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Leave > Leave List'
    expected: 'The Leave List page with filters is shown'
  - action: 'Check the filters'
    expected: 'From/To date filters are visible'
tags:
  - regression
  - leave
  - web
target: web
priority: p2
---
