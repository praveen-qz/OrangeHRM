---
id: add-employee-duplicate-id
title: 'An Employee Id cannot be used twice'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open PIM > Add Employee, enter a unique name and Employee Id and click Save'
    expected: '"Successfully Saved" is shown'
  - action: 'Open Add Employee again, enter another name with the same Employee Id'
    expected: '"Employee Id already exists" is shown'
  - action: 'Click Save'
    expected: 'The second employee is not created'
  - action: 'Search the Employee List by that Employee Id and delete the employee'
    expected: '"Successfully Deleted" is shown and it is no longer listed'
tags:
  - regression
  - pim
  - web
target: web
priority: p1
---
