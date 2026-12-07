---
id: leave-usage-report
title: 'Leave usage report form is displayed'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Leave > Reports > Leave Entitlements and Usage Report'
    expected: 'The report page is shown'
  - action: 'Check the form'
    expected: 'Report criteria fields and a Generate button are shown'
tags:
  - regression
  - leave
  - web
target: web
priority: p2
---
