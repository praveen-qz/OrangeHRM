---
id: directory-unknown-name
title: 'Directory rejects an employee name that does not exist'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Directory and type "zzzzqqq" in Employee Name'
    expected: 'The suggestion list shows "No Records Found"'
  - action: 'Click Search'
    expected: '"Invalid" is shown under Employee Name'
tags:
  - regression
  - directory
  - negative
  - web
target: web
priority: p2
---
