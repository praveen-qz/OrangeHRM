---
id: pim-termination-reasons
title: 'Termination reasons page loads'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open PIM > Configuration > Termination Reasons'
    expected: 'The Termination Reasons page is shown'
  - action: 'Check the list'
    expected: 'Termination reasons are listed'
tags:
  - regression
  - pim
  - web
target: web
priority: p2
---
