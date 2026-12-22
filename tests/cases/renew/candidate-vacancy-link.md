---
id: candidate-vacancy-link
title: 'A candidate can be added against a new vacancy'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Recruitment > Vacancies and add a vacancy with a unique name, a job title and a hiring manager'
    expected: '"Successfully Saved" is shown'
  - action: 'Open Candidates, click Add, enter a unique name and valid email, pick that vacancy and click Save'
    expected: '"Successfully Saved" is shown and the candidate profile opens'
  - action: 'Return to Candidates and search by that vacancy'
    expected: 'The candidate is listed'
  - action: 'Delete the candidate and then the vacancy created by this test'
    expected: 'Both are removed from their lists'
tags:
  - regression
  - recruitment
  - web
target: web
priority: p1
---
