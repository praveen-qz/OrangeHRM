---
id: termination-reason-lifecycle
title: 'Termination reason can be added, kept unique, renamed and deleted'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open PIM > Configuration > Termination Reasons, click Add, then click Save with the form empty'
    expected: '"Required" is shown under Name'
  - action: 'Enter a unique termination reason name and click Save'
    expected: '"Successfully Saved" is shown and the new name is listed'
  - action: 'Click Add and enter the same name again'
    expected: '"Already exists" is shown under Name'
  - action: 'Click Cancel, edit the new entry, change its name to another unique value and click Save'
    expected: '"Successfully Updated" is shown and only the new name is listed'
  - action: 'Delete the entry created by this test and confirm "Yes, Delete"'
    expected: '"Successfully Deleted" is shown and it is no longer listed'
tags:
  - regression
  - pim
  - web
target: web
priority: p1
---
