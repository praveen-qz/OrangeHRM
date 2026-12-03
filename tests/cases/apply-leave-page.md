---
id: apply-leave-page
title: 'Apply Leave offers a form or explains why leave cannot be applied'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Leave > Apply'
    expected: 'Either the leave application form or the message "No Leave Types with Leave Balance" is shown'
tags:
  - regression
  - leave
  - web
target: web
priority: p1
---
