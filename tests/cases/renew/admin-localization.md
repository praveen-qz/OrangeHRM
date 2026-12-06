---
id: admin-localization
title: 'Localization page loads'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Admin > Configuration > Localization'
    expected: 'The Localization form is shown'
  - action: 'Check the fields'
    expected: 'Language and date format fields are visible'
tags:
  - regression
  - admin
  - web
target: web
priority: p2
---
