---
id: admin-modules-configuration
title: 'Module configuration is displayed'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Admin > Configuration > Modules'
    expected: 'The Module Configuration page is shown'
  - action: 'Check the options'
    expected: 'A toggle is shown for each configurable module'
tags:
  - regression
  - admin
  - web
target: web
priority: p2
---
