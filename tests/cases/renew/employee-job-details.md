---
id: employee-job-details
title: 'Job details persist after reload'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Add an employee with a unique name and open Job'
    expected: 'The Job form is shown'
  - action: 'Pick a Job Title and an Employment Status and click Save'
    expected: '"Successfully Updated" is shown'
  - action: 'Reload the page'
    expected: 'The chosen Job Title and Employment Status are still selected'
  - action: 'Delete the employee created by this test and confirm "Yes, Delete"'
    expected: '"Successfully Deleted" is shown and it is no longer listed'
tags:
  - regression
  - pim
  - web
target: web
priority: p2
---
