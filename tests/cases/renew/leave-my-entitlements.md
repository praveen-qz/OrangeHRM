---
id: leave-my-entitlements
title: 'My leave entitlements page is displayed'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Leave > Entitlements > My Entitlements'
    expected: 'The My Leave Entitlements page is shown'
  - action: 'Check the results'
    expected: 'Entitlement records or "No Records Found" are shown'
tags:
  - regression
  - leave
  - web
target: web
priority: p2
---
