---
id: admin-language-packages
title: 'Language packages list is displayed'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Admin > Configuration > Language Packages'
    expected: 'The Language Packages page is shown'
  - action: 'Check the list'
    expected: 'Language packages are listed'
tags:
  - regression
  - admin
  - web
target: web
priority: p2
---
