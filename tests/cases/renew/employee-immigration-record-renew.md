---
id: employee-immigration-record-renew
title: 'An immigration record can be added to and removed from an employee'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Add an employee with a unique name and open Immigration'
    expected: 'The Immigration section is shown'
  - action: 'Click Add under Assigned Immigration Records and click Save with the form empty'
    expected: '"Required" is shown under Number'
  - action: 'Enter a unique Number, keep the Passport option and click Save'
    expected: '"Successfully Saved" is shown and the record is listed'
  - action: 'Delete the record and confirm'
    expected: 'The record is no longer listed'
  - action: 'Delete the employee created by this test and confirm "Yes, Delete"'
    expected: '"Successfully Deleted" is shown and it is no longer listed'
tags:
  - regression
  - pim
  - web
target: web
priority: p2
---
