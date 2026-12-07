---
id: admin-corporate-branding
title: 'Corporate Branding page is displayed'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Admin > Corporate Branding'
    expected: 'The Corporate Branding page is shown'
  - action: 'Check the form'
    expected: 'Color and image upload fields are shown'
tags:
  - regression
  - admin
  - web
target: web
priority: p2
---
