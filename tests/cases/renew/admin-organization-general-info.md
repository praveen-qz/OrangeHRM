---
id: admin-organization-general-info
title: 'General Information page loads'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Admin > Organization > General Information'
    expected: 'The General Information form is shown'
  - action: 'Check the fields'
    expected: 'Organization name field is visible'
tags:
  - regression
  - admin
  - web
target: web
priority: p2
---
