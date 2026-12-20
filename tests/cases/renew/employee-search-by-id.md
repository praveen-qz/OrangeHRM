---
id: employee-search-by-id
title: 'A new employee can be found by Employee Id and name'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open PIM > Add Employee, enter a unique name and Employee Id and click Save'
    expected: '"Successfully Saved" is shown and Personal Details opens'
  - action: 'Open Employee List, search by that Employee Id'
    expected: 'Exactly one record is listed with that name'
  - action: 'Click Reset and search by the unique first name'
    expected: 'The employee is listed'
  - action: 'Delete the employee created by this test and confirm "Yes, Delete"'
    expected: '"Successfully Deleted" is shown and it is no longer listed'
tags:
  - regression
  - pim
  - web
target: web
priority: p1
---
