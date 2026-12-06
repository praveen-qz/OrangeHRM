---
id: leave-types-list
title: 'Leave types list is displayed'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Leave > Configure > Leave Types'
    expected: 'The Leave Types page is shown'
  - action: 'Check the list'
    expected: 'Leave types are listed'
tags:
  - regression
  - leave
  - web
target: web
priority: p2
---
