---
id: admin-user-search-filters
title: 'Users can be filtered by username and role'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Admin > User Management > Users and search by the username Admin'
    expected: 'The Admin user is listed'
  - action: 'Click Reset and set User Role to ESS, then search'
    expected: 'Only ESS users are listed, or "No Records Found" is shown'
  - action: 'Click Reset and search by a username that does not exist'
    expected: '"No Records Found" is shown'
tags:
  - regression
  - admin
  - web
target: web
priority: p2
---
