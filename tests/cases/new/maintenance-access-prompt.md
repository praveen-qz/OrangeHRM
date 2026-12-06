---
id: maintenance-access-prompt
title: 'Maintenance asks for password'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Maintenance'
    expected: 'A password confirmation prompt is shown'
  - action: 'Check the prompt'
    expected: 'Confirm and Cancel options are visible'
tags:
  - regression
  - maintenance
  - web
target: web
priority: p2
---
