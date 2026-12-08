---
id: candidate-email-validation
title: 'Add Candidate validates email and then saves'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Recruitment > Candidates, click Add, then click Save with the form empty'
    expected: 'Required messages are shown for the name and Email'
  - action: 'Enter a unique name and an invalid email'
    expected: 'A message about the expected email format is shown'
  - action: 'Enter a valid email and click Save'
    expected: '"Successfully Saved" is shown and the candidate profile opens'
  - action: 'Return to Candidates, search by that name and delete the candidate'
    expected: '"Successfully Deleted" is shown and it is no longer listed'
tags:
  - regression
  - recruitment
  - web
target: web
priority: p1
---
