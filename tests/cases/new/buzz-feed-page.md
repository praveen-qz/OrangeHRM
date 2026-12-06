---
id: buzz-feed-page
title: 'Buzz feed loads'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Buzz'
    expected: 'The Buzz page is shown'
  - action: 'Check the post box'
    expected: 'The post input is visible'
tags:
  - regression
  - buzz
  - web
target: web
priority: p2
---
