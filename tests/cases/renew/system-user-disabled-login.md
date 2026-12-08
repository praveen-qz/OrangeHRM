---
id: system-user-disabled-login
title: 'A disabled user cannot sign in'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Add an employee with a unique name, then add an ESS user for that employee with status Disabled'
    expected: '"Successfully Saved" is shown and the user is listed as Disabled'
  - action: 'Log out and try to sign in as that user'
    expected: 'An account disabled message is shown and the login page remains'
  - action: 'Sign in as Admin and delete the user and the employee created by this test'
    expected: 'Both are removed from their lists'
tags:
  - regression
  - admin
  - web
target: web
priority: p0
---
