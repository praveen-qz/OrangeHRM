---
id: pim-custom-fields
title: 'Custom fields list is displayed'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open PIM > Configuration > Custom Fields'
    expected: 'The Custom Fields page is shown'
  - action: 'Check the page controls'
    expected: 'The field list and Add button are shown'
tags:
  - regression
  - pim
  - web
target: web
priority: p2
---
