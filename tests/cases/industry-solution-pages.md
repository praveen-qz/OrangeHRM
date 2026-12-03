---
id: industry-solution-pages
title: 'Industry pages show content for their own industry'
persona: default
preconditions:
  - 'OrangeHRM website is reachable at env: BASE_URL (https://orangehrm.com)'
  - 'A fresh browser context is used (no cookies or saved choices)'
steps:
  - action: 'Open "/why-orangehrm/business-solutions/hr-software-for-healthcare"'
    expected: 'The heading "Dependable HR for Healthcare Teams" is visible and the sections describe healthcare'
  - action: 'Open "/why-orangehrm/business-solutions/hr-software-for-education"'
    expected: 'The heading "The Reliable Choice for Educational HR" is visible'
  - action: 'Read every section heading on the education page'
    expected: 'All headings refer to education, not another industry'
tags:
  - regression
  - solutions
  - web
target: web
priority: p2
---
