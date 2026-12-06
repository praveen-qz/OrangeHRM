---
id: pim-reporting-methods
title: 'Reporting methods page loads'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open PIM > Configuration > Reporting Methods'
    expected: 'The Reporting Methods page is shown'
  - action: 'Check the list'
    expected: 'Reporting methods are listed'
tags:
  - regression
  - pim
  - web
target: web
priority: p2
---
