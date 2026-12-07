---
id: leave-assign-page
title: 'Assign leave form is displayed'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Leave > Assign Leave'
    expected: 'The Assign Leave page is shown'
  - action: 'Check the form'
    expected: 'Employee Name, Leave Type and date fields are shown'
tags:
  - regression
  - leave
  - web
target: web
priority: p2
---
