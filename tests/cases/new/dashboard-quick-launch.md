---
id: dashboard-quick-launch
title: 'Dashboard shows Quick Launch'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open the Dashboard'
    expected: 'The Dashboard is shown'
  - action: 'Check the widgets'
    expected: 'Quick Launch widget is visible'
tags:
  - regression
  - dashboard
  - web
target: web
priority: p2
---
