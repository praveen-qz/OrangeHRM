---
id: system-user-create-login
title: 'A new ESS user can sign in and cannot see the Admin menu'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open PIM > Add Employee and save an employee with a unique name'
    expected: '"Successfully Saved" is shown'
  - action: 'Open Admin > User Management > Users, add an enabled ESS user for that employee with a unique username and a strong password'
    expected: '"Successfully Saved" is shown and the user is listed'
  - action: 'Log out and sign in as the new user'
    expected: 'The Dashboard opens and the Admin menu item is not shown'
  - action: 'Log out, sign in as Admin and delete the user and the employee created by this test'
    expected: 'Both are removed from their lists'
tags:
  - regression
  - admin
  - web
target: web
priority: p0
---
