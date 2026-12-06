---
id: pim-configuration-optional-fields
title: 'PIM optional fields configuration loads'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open PIM > Configuration > Optional Fields'
    expected: 'The Optional Fields page is shown'
  - action: 'Check the toggles'
    expected: 'Toggles are displayed'
tags:
  - regression
  - pim
  - web
target: web
priority: p2
---
