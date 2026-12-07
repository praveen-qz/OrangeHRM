---
id: admin-oauth-client-list
title: 'OAuth client list is displayed'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Admin > Configuration > Register OAuth Client'
    expected: 'The OAuth Client List page is shown'
  - action: 'Check the list'
    expected: 'The client table and Add button are shown'
tags:
  - regression
  - admin
  - web
target: web
priority: p2
---
