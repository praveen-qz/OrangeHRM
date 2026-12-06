---
id: admin-skills-list
title: 'Skills list is displayed'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Admin > Qualifications > Skills'
    expected: 'The Skills page is shown'
  - action: 'Check the list'
    expected: 'Skills are listed'
tags:
  - regression
  - admin
  - web
target: web
priority: p2
---
