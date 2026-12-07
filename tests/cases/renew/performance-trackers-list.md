---
id: performance-trackers-list
title: 'Performance trackers list is displayed'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Performance > Configure > Trackers'
    expected: 'The Performance Trackers page is shown'
  - action: 'Check the page controls'
    expected: 'The tracker list and Add button are shown'
tags:
  - regression
  - performance
  - web
target: web
priority: p2
---
