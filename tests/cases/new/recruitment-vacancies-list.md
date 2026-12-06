---
id: recruitment-vacancies-list
title: 'Vacancies list is displayed'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Recruitment > Vacancies'
    expected: 'The Vacancies page is shown'
  - action: 'Check the list'
    expected: 'Vacancies or 'No Records Found' are shown'
tags:
  - regression
  - recruitment
  - web
target: web
priority: p2
---
