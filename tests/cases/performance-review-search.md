---
id: performance-review-search
title: 'Performance reviews can be searched'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Performance > Manage Reviews > Employee Reviews'
    expected: 'Filters for Employee Name, Job Title, Sub Unit, Review Status and dates are shown'
  - action: 'Click Search'
    expected: 'Matching reviews are listed, or "No Records Found" is shown, without an error'
tags:
  - regression
  - performance
  - web
target: web
priority: p3
---
