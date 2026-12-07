---
id: claim-expense-types
title: 'Claim expense types list is displayed'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Claim > Configuration > Expense Types'
    expected: 'The Expense Types page is shown'
  - action: 'Check the page controls'
    expected: 'The expense type list and Add button are shown'
tags:
  - regression
  - claim
  - web
target: web
priority: p2
---
