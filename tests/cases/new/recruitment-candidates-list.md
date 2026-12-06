---
id: recruitment-candidates-list
title: 'Candidates list is displayed'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Recruitment > Candidates'
    expected: 'The Candidates page is shown'
  - action: 'Check the filters'
    expected: 'Filters and table are visible'
tags:
  - regression
  - recruitment
  - web
target: web
priority: p2
---
