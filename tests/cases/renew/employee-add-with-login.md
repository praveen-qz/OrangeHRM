---
id: employee-add-with-login
title: 'An employee can be added together with login details'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open PIM > Add Employee, enter a unique name and switch on Create Login Details'
    expected: 'Username, Status, Password and Confirm Password fields are shown'
  - action: 'Enter a unique username, a password and a different Confirm Password, then click Save'
    expected: '"Passwords do not match" is shown and the employee is not saved'
  - action: 'Make Confirm Password match and click Save'
    expected: '"Successfully Saved" is shown and Personal Details opens'
  - action: 'Open Admin > User Management > Users and search by the username'
    expected: 'The user is listed as Enabled'
  - action: 'Delete the user and then the employee created by this test'
    expected: 'Both are removed from their lists'
tags:
  - regression
  - pim
  - web
target: web
priority: p1
---
