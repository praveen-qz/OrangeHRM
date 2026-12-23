---
id: org-general-information-edit-cancel-renew
title: 'General Information is read-only until Edit is clicked'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Admin > Organization > General Information'
    expected: 'The organization fields are shown disabled'
  - action: 'Click the Edit switch'
    expected: 'The fields become editable and a Save button is shown'
  - action: 'Click the Edit switch again without changing anything'
    expected: 'The fields are disabled again and the values are unchanged'
tags:
  - regression
  - admin
  - web
target: web
priority: p3
---
