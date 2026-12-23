---
id: work-shift-add-delete-renew
title: 'A work shift can be added and deleted'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Admin > Job > Work Shifts, click Add, then click Save with the form empty'
    expected: '"Required" is shown under Shift Name'
  - action: 'Enter a unique shift name, keep the default From and To times and click Save'
    expected: '"Successfully Saved" is shown and the shift is listed with its hours per day'
  - action: 'Delete the work shift created by this test and confirm "Yes, Delete"'
    expected: '"Successfully Deleted" is shown and it is no longer listed'
tags:
  - regression
  - admin
  - web
target: web
priority: p2
---
