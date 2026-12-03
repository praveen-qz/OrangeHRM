---
id: vacancy-required-fields
title: 'A vacancy needs a name, job title and hiring manager'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Recruitment > Vacancies and click Add'
    expected: 'The Add Vacancy form is shown'
  - action: 'Click Save with the form empty'
    expected: '"Required" is shown under Vacancy Name, Job Title and Hiring Manager'
tags:
  - regression
  - recruitment
  - negative
  - web
target: web
priority: p1
---
