---
id: time-project-report
title: 'Project report form is displayed'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Time > Reports > Project Reports'
    expected: 'The Project Report page is shown'
  - action: 'Check the form'
    expected: 'A Project Name field and View button are shown'
tags:
  - regression
  - time
  - web
target: web
priority: p2
---
