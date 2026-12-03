---
id: logout-ends-session
title: 'Logging out ends the session'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open the user menu at the top right and click "Logout"'
    expected: 'The login page is shown'
  - action: 'Open "/web/index.php/dashboard/index" directly'
    expected: 'The login page is shown instead of the Dashboard'
tags:
  - smoke
  - auth
  - web
target: web
priority: p0
---
