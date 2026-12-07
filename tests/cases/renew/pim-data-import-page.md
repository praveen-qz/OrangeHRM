---
id: pim-data-import-page
title: 'Data import page is displayed'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open PIM > Configuration > Data Import'
    expected: 'The Data Import page is shown'
  - action: 'Check the form'
    expected: 'A file upload field and Upload button are shown'
tags:
  - regression
  - pim
  - web
target: web
priority: p2
---
