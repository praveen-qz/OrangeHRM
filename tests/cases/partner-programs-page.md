---
id: partner-programs-page
title: 'Partner page explains why and how to partner'
persona: default
preconditions:
  - 'OrangeHRM website is reachable at env: BASE_URL (https://orangehrm.com)'
  - 'A fresh browser context is used (no cookies or saved choices)'
steps:
  - action: 'Open "/why-orangehrm/partners/partner-programs"'
    expected: 'The heading "Partner with OrangeHRM" is visible'
  - action: 'Scroll down'
    expected: 'The sections "Why Partner with OrangeHRM?", "Our Partners" and "Explore Our Partnership Opportunities" are shown'
tags:
  - regression
  - company
  - web
target: web
priority: p3
---
