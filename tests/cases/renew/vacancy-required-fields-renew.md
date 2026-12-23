---
id: vacancy-required-fields-renew
title: 'Add Vacancy requires name, job title and hiring manager'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Recruitment > Vacancies, click Add, then click Save with the form empty'
    expected: '"Required" is shown for Vacancy Name, Job Title and Hiring Manager'
  - action: 'Enter only a unique vacancy name and click Save'
    expected: '"Required" is still shown for Job Title and Hiring Manager and nothing is saved'
tags:
  - regression
  - recruitment
  - web
target: web
priority: p2
---
