---
id: system-user-required-fields
title: 'A system user cannot be saved with an empty form'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Admin > User Management > Users and click Add'
    expected: 'The Add User form is shown'
  - action: 'Click Save with the form empty'
    expected: 'Required messages are shown for the fields and no user is created'
tags:
  - regression
  - admin
  - negative
  - web
target: web
priority: p1
---
