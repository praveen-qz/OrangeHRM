---
id: login-valid-credentials
title: 'Admin can log in and reach the Dashboard'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'User is signed out (fresh browser session)'
steps:
  - action: 'Open the login page'
    expected: 'Username and Password fields and a Login button are visible'
  - action: 'Enter username "Admin" and password "admin123", then click Login'
    expected: 'The Dashboard opens with the user menu at the top right'
tags:
  - smoke
  - auth
  - web
target: web
priority: p0
---
