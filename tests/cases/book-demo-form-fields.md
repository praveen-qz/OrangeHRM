---
id: book-demo-form-fields
title: 'Book a Free Demo page shows a complete request form'
persona: default
preconditions:
  - 'OrangeHRM website is reachable at env: BASE_URL (https://orangehrm.com)'
  - 'A fresh browser context is used (no cookies or saved choices)'
  - 'This is a live website: do not submit any form with real or made-up details'
steps:
  - action: 'Open "/book-a-free-demo"'
    expected: 'The heading "We Just Need a Few Details." is visible'
  - action: 'Look at the form'
    expected: 'It has Full Name, Work Email, Phone Number, Country, Company Name, Job Title and No Of Employees fields and a "Get a Free Demo" button'
  - action: 'Open the "No Of Employees" list'
    expected: 'The choices are "< 10", "11 - 50", "51 - 200", "200 - 1,000" and "> 1,000"'
tags:
  - regression
  - forms
  - web
target: web
priority: p1
---
