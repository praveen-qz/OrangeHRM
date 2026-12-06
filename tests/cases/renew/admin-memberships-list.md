---
id: admin-memberships-list
title: 'Memberships list is displayed'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Admin > Memberships'
    expected: 'The Memberships page is shown'
  - action: 'Check the list'
    expected: 'Memberships are listed'
tags:
  - regression
  - admin
  - web
target: web
priority: p2
---
