---
id: employee-personal-details-persist
title: 'Edited personal details remain after reload'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Add an employee with a unique name'
    expected: '"Successfully Saved" is shown and Personal Details opens'
  - action: 'Set Nationality, Marital Status and Date of Birth, then save that section'
    expected: '"Successfully Updated" is shown'
  - action: 'Reload the page'
    expected: 'The three values are still as entered'
  - action: 'Delete the employee created by this test and confirm "Yes, Delete"'
    expected: '"Successfully Deleted" is shown and it is no longer listed'
tags:
  - regression
  - pim
  - web
target: web
priority: p1
---
