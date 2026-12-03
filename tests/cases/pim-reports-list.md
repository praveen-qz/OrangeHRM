---
id: pim-reports-list
title: 'PIM reports are listed and can be opened'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open PIM > Reports'
    expected: 'A list of saved reports is shown with a record count'
  - action: 'Open one report from its row'
    expected: 'The report table loads without an error'
tags:
  - regression
  - pim
  - reports
  - web
target: web
priority: p2
---
