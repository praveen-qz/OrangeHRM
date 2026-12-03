---
id: change-password-form
title: 'Change Password page asks for the current and new password'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
  - 'Do not save a new password: the account is shared'
steps:
  - action: 'Open the user menu and click "Change Password"'
    expected: 'The Update Password page shows Username, Current Password, Password and Confirm Password'
  - action: 'Click Save with the fields empty'
    expected: '"Required" is shown under Current Password and Password, "Passwords do not match" under Confirm Password, and nothing changes'
tags:
  - regression
  - auth
  - web
target: web
priority: p1
---
