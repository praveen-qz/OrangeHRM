---
id: leave-entitlement-required-fields-renew
title: 'Add Entitlement requires employee, leave type and amount'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Leave > Entitlements > Add Entitlements and click Save with the form empty'
    expected: '"Required" is shown under Employee Name and Entitlement'
  - action: 'Enter an entitlement of "abc"'
    expected: 'A message says the value should be a number'
  - action: 'Click the Cancel button or open another menu item'
    expected: 'Nothing is saved and no entitlement is added'
tags:
  - regression
  - leave
  - web
target: web
priority: p2
---
