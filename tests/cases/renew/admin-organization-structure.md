---
id: admin-organization-structure
title: 'Organization structure page loads'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Admin > Organization > Structure'
    expected: 'The Organization Structure page is shown'
  - action: 'Check the tree'
    expected: 'The organization tree is visible'
tags:
  - regression
  - admin
  - web
target: web
priority: p2
---
