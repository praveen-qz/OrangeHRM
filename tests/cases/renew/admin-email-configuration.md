---
id: admin-email-configuration
title: 'Email configuration page loads'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Admin > Configuration > Email Configuration'
    expected: 'The Email Configuration form is shown'
  - action: 'Check the fields'
    expected: 'Mail type field is visible'
tags:
  - regression
  - admin
  - web
target: web
priority: p2
---
