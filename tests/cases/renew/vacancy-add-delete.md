---
id: vacancy-add-delete
title: 'A vacancy can be created for a job title and deleted'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Recruitment > Vacancies, click Add, then click Save with the form empty'
    expected: 'Required messages are shown for Vacancy Name, Job Title and Hiring Manager'
  - action: 'Enter a unique vacancy name, pick a job title, type a hiring manager name and choose a suggestion, then click Save'
    expected: '"Successfully Saved" is shown'
  - action: 'Return to Vacancies and search by the vacancy name'
    expected: 'The vacancy is listed with the chosen job title'
  - action: 'Delete the vacancy created by this test and confirm "Yes, Delete"'
    expected: '"Successfully Deleted" is shown and it is no longer listed'
tags:
  - regression
  - recruitment
  - web
target: web
priority: p1
---
