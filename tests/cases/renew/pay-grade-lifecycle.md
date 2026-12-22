---
id: pay-grade-lifecycle
title: 'Pay grade can be added, kept unique, renamed and deleted'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Admin > Job > Pay Grades, click Add, then click Save with the form empty'
    expected: '"Required" is shown under Name'
  - action: 'Enter a unique pay grade name and click Save'
    expected: '"Successfully Saved" is shown'
  - action: 'Return to Pay Grades, click Add and enter the same name again'
    expected: '"Already exists" is shown under Name'
  - action: 'Open the new pay grade, change its name to another unique value and click Save'
    expected: '"Successfully Updated" is shown and only the new name is listed'
  - action: 'Delete the pay grade created by this test and confirm "Yes, Delete"'
    expected: '"Successfully Deleted" is shown and it is no longer listed'
tags:
  - regression
  - admin
  - web
target: web
priority: p1
---
