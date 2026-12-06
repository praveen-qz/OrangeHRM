---
id: my-info-contact-details
title: 'My Info contact details load'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open My Info > Contact Details'
    expected: 'The Contact Details form is shown'
  - action: 'Check the fields'
    expected: 'Address and phone fields are visible'
tags:
  - regression
  - my-info
  - web
target: web
priority: p2
---
