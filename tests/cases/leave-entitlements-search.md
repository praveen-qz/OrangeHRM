---
id: leave-entitlements-search
title: 'Leave entitlements can be searched by employee'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Leave > Entitlements > Employee Entitlements'
    expected: 'Employee Name, Leave Type and Leave Period fields and a Search button are shown'
  - action: 'Click Search without an employee name'
    expected: '"Required" is shown under Employee Name'
tags:
  - regression
  - leave
  - web
target: web
priority: p2
---
