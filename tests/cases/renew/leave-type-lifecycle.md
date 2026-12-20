---
id: leave-type-lifecycle
title: 'A leave type can be added, kept unique and deleted'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Leave > Configure > Leave Types, click Add, then click Save with the form empty'
    expected: '"Required" is shown under Name'
  - action: 'Enter a unique leave type name and click Save'
    expected: '"Successfully Saved" is shown and the type is listed'
  - action: 'Click Add and enter the same name again'
    expected: '"Already exists" is shown under Name'
  - action: 'Delete the leave type created by this test and confirm "Yes, Delete"'
    expected: '"Successfully Deleted" is shown and it is no longer listed'
tags:
  - regression
  - leave
  - web
target: web
priority: p2
---
