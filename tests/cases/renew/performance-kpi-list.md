---
id: performance-kpi-list
title: 'Performance KPIs page loads'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Performance > Configure > KPIs'
    expected: 'The Key Performance Indicators page is shown'
  - action: 'Check the filters'
    expected: 'Job title filter is visible'
tags:
  - regression
  - performance
  - web
target: web
priority: p2
---
