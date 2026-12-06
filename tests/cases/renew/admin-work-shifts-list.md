---
id: admin-work-shifts-list
title: 'Work shifts list is displayed'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Admin > Job > Work Shifts'
    expected: 'The Work Shifts page is shown'
  - action: 'Check the list'
    expected: 'The list or "No Records Found" is shown'
tags:
  - regression
  - admin
  - web
target: web
priority: p2
---
