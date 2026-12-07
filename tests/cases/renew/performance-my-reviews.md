---
id: performance-my-reviews
title: 'My reviews page is displayed'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Performance > Manage Reviews > My Reviews'
    expected: 'The My Reviews page is shown'
  - action: 'Check the results'
    expected: 'Review records or "No Records Found" are shown'
tags:
  - regression
  - performance
  - web
target: web
priority: p2
---
