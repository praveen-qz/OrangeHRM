---
id: leave-entitlements-add-page
title: 'Add Entitlements page loads'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Leave > Entitlements > Add Entitlements'
    expected: 'The Add Entitlement form is shown'
  - action: 'Check the fields'
    expected: 'Employee name and leave type fields are visible'
tags:
  - regression
  - leave
  - web
target: web
priority: p2
---
