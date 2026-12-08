---
id: leave-type-and-entitlement
title: 'An entitlement can be granted for a new leave type'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Leave > Configure > Leave Types and add a type with a unique name'
    expected: '"Successfully Saved" is shown and the type is listed'
  - action: 'Add an employee with a unique name, then open Leave > Entitlements > Add Entitlements'
    expected: 'The Add Entitlement form is shown'
  - action: 'Pick that employee and leave type, enter 5 days, click Save and confirm if asked'
    expected: 'The entitlement of 5 days is listed'
  - action: 'Delete the entitlement, the leave type and the employee created by this test'
    expected: 'All three are removed'
tags:
  - regression
  - leave
  - web
target: web
priority: p1
---
