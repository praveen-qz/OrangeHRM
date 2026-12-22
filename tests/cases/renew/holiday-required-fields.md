---
id: holiday-required-fields
title: 'A holiday needs a name and a date'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Leave > Configure > Holidays, click Add, then click Save with the form empty'
    expected: 'Required messages are shown for Name and Date'
  - action: 'Enter a unique name only and click Save'
    expected: '"Required" is still shown for Date'
  - action: 'Enter a date in the current leave period and click Save'
    expected: '"Successfully Saved" is shown'
  - action: 'Delete the holiday created by this test and confirm "Yes, Delete"'
    expected: '"Successfully Deleted" is shown and it is no longer listed'
tags:
  - regression
  - leave
  - web
target: web
priority: p2
---
