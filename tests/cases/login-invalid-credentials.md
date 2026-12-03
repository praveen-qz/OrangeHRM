---
id: login-invalid-credentials
title: 'Wrong password is rejected'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'User is signed out (fresh browser session)'
steps:
  - action: 'Open the login page'
    expected: 'The login form is visible'
  - action: 'Enter username "Admin" and password "not-the-password", then click Login'
    expected: 'The message "Invalid credentials" is shown and the login page stays open'
tags:
  - regression
  - auth
  - negative
  - web
target: web
priority: p0
---
