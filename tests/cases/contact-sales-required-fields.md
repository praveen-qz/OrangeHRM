---
id: contact-sales-required-fields
title: 'Contact Sales form is not sent while fields are missing or invalid'
persona: default
preconditions:
  - 'OrangeHRM website is reachable at env: BASE_URL (https://orangehrm.com)'
  - 'A fresh browser context is used (no cookies or saved choices)'
  - 'This is a live website: do not submit any form with real or made-up details'
steps:
  - action: 'Open "/contact-sales"'
    expected: 'Full Name, Email, Phone Number, Country, Company Name, Job Title, No Of Employees and Message are all required'
  - action: 'Click "Contact Sales" with the form empty'
    expected: 'The form is not sent and the cursor moves to Full Name'
  - action: 'Enter Full Name "Test User" and Email "not-an-email", then click "Contact Sales"'
    expected: 'The form is not sent and the browser treats the email as invalid'
tags:
  - regression
  - forms
  - web
target: web
priority: p1
---
