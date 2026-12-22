---
id: employee-work-experience
title: 'Work experience can be added and removed on an employee'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Add an employee with a unique name and open Qualifications'
    expected: 'The Qualifications section is shown'
  - action: 'Click Add under Work Experience and click Save with the form empty'
    expected: '"Required" is shown for Company and Job Title'
  - action: 'Enter a unique company and job title and click Save'
    expected: '"Successfully Saved" is shown and the entry is listed'
  - action: 'Delete the work experience entry and confirm'
    expected: 'The entry is no longer listed'
  - action: 'Delete the employee created by this test and confirm "Yes, Delete"'
    expected: '"Successfully Deleted" is shown and it is no longer listed'
tags:
  - regression
  - pim
  - web
target: web
priority: p2
---
