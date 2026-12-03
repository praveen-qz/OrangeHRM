---
id: header-book-demo-button
title: 'The header "Book a Free Demo" button opens the demo page'
persona: default
preconditions:
  - 'OrangeHRM website is reachable at env: BASE_URL (https://orangehrm.com)'
  - 'A fresh browser context is used (no cookies or saved choices)'
steps:
  - action: 'Open "/pricing"'
    expected: 'A "Book a Free Demo" button is visible in the header'
  - action: 'Click it'
    expected: 'The page at "/book-a-free-demo" opens with the demo request form'
tags:
  - smoke
  - navigation
  - web
target: web
priority: p0
---
