---
id: pim-add-employee-required-fields
title: 'Add Employee requires first and last name'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open PIM > Add Employee and click Save with empty fields'
    expected: 'Required validation messages are shown for first and last name'
  - action: 'Check that the form stays open'
    expected: 'The employee is not saved'
tags:
  - regression
  - pim
  - web
target: web
priority: p2
---
