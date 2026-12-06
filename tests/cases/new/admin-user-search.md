---
id: admin-user-search
title: 'Admin can search system users by username'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Admin > User Management'
    expected: 'The Users table is shown'
  - action: 'Search for username Admin'
    expected: 'At least one record is listed'
tags:
  - regression
  - admin
  - web
target: web
priority: p2
---
