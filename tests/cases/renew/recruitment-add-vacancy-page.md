---
id: recruitment-add-vacancy-page
title: 'Add Vacancy form loads'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Recruitment > Vacancies and click Add'
    expected: 'The Add Vacancy form is shown'
  - action: 'Check the fields'
    expected: 'Vacancy name and job title fields are visible'
tags:
  - regression
  - recruitment
  - web
target: web
priority: p2
---
