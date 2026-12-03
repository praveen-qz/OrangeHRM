---
id: my-info-personal-details
title: 'My Info shows the signed-in employee personal details'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
  - 'Do not save changes: the record is shared'
steps:
  - action: 'Click "My Info" in the side menu'
    expected: 'The Personal Details page shows the full name, Employee Id, Nationality, Marital Status, Date of Birth and Gender'
  - action: 'Click the "Contact Details" section'
    expected: 'The contact details form opens for the same employee'
tags:
  - regression
  - pim
  - web
target: web
priority: p2
---
