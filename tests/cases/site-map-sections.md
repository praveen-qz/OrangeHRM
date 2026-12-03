---
id: site-map-sections
title: 'Site map groups links by section'
persona: default
preconditions:
  - 'OrangeHRM website is reachable at env: BASE_URL (https://orangehrm.com)'
  - 'A fresh browser context is used (no cookies or saved choices)'
steps:
  - action: 'Open "/site-map"'
    expected: 'The heading "Site Map" is visible'
  - action: 'Scroll through the page'
    expected: 'The sections "Solutions", "Why Orange HRM", "Resources", "Company" and "Pricing" are listed'
  - action: 'Click three links from different sections'
    expected: 'Each opens a page without a 404 error'
tags:
  - regression
  - navigation
  - web
target: web
priority: p3
---
