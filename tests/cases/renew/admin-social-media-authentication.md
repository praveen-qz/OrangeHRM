---
id: admin-social-media-authentication
title: 'Social Media Authentication page is displayed'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Admin > Configuration > Social Media Authentication'
    expected: 'The Provider List page is shown'
  - action: 'Check the page controls'
    expected: 'An Add button is shown'
tags:
  - regression
  - admin
  - web
target: web
priority: p2
---
