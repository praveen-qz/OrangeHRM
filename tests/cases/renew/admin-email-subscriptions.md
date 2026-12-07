---
id: admin-email-subscriptions
title: 'Email subscriptions list is displayed'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Admin > Configuration > Email Subscriptions'
    expected: 'The Email Subscriptions page is shown'
  - action: 'Check the list'
    expected: 'Notification types are listed with toggles'
tags:
  - regression
  - admin
  - web
target: web
priority: p2
---
