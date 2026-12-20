---
id: employee-dependent-add-delete
title: 'A dependent can be added and removed from an employee'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Add an employee with a unique name and open Dependents'
    expected: 'The Dependents section is shown'
  - action: 'Click Add under Assigned Dependents and click Save with the form empty'
    expected: '"Required" is shown for Name and Relationship'
  - action: 'Enter a unique name, choose Child as Relationship and click Save'
    expected: '"Successfully Saved" is shown and the dependent is listed'
  - action: 'Delete the dependent and confirm'
    expected: 'The dependent is no longer listed'
  - action: 'Delete the employee created by this test and confirm "Yes, Delete"'
    expected: '"Successfully Deleted" is shown and it is no longer listed'
tags:
  - regression
  - pim
  - web
target: web
priority: p2
---
