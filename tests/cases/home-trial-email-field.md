---
id: home-trial-email-field
title: 'Home page free-trial email field checks the address format'
persona: default
preconditions:
  - 'OrangeHRM website is reachable at env: BASE_URL (https://orangehrm.com)'
  - 'A fresh browser context is used (no cookies or saved choices)'
  - 'This is a live website: do not submit any form with real or made-up details'
steps:
  - action: 'Open the home page "/"'
    expected: 'The "Your email address" field and "Start Your 30 Day Free Trial" button are visible'
  - action: 'Type "abc" in the field and click elsewhere, without clicking the button'
    expected: 'The typed text stays in the field and the browser treats it as an invalid email'
tags:
  - regression
  - forms
  - home
  - web
target: web
priority: p2
---
