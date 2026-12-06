---
id: admin-languages-list
title: 'Languages list is displayed'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Admin > Qualifications > Languages'
    expected: 'The Languages page is shown'
  - action: 'Check the list'
    expected: 'Languages are listed'
tags:
  - regression
  - admin
  - web
target: web
priority: p2
---
