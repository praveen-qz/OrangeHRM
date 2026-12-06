---
id: pim-employee-search-by-name
title: 'Employee search by name'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open PIM and type Admin in the Employee Name field, then click Search'
    expected: 'The results table is refreshed'
  - action: 'Check the results'
    expected: 'Matching records or "No Records Found" are shown'
tags:
  - regression
  - pim
  - web
target: web
priority: p2
---
