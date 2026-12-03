---
id: employee-search-no-results
title: 'Searching for a missing Employee Id returns nothing'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open PIM > Employee List'
    expected: 'The employee table is shown'
  - action: 'Enter Employee Id "999999999" and click Search'
    expected: '"No Records Found" is shown and the table is empty'
tags:
  - regression
  - pim
  - negative
  - web
target: web
priority: p2
---
