---
id: claim-configuration-events
title: 'Claim events page loads'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Claim > Configuration > Events'
    expected: 'The Expenses Events page is shown'
  - action: 'Check the list'
    expected: 'The list or "No Records Found" is shown'
tags:
  - regression
  - claim
  - web
target: web
priority: p2
---
