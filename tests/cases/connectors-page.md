---
id: connectors-page
title: 'Connectors page lists integrations by category'
persona: default
preconditions:
  - 'OrangeHRM website is reachable at env: BASE_URL (https://orangehrm.com)'
  - 'A fresh browser context is used (no cookies or saved choices)'
steps:
  - action: 'Open "/solutions/connectors"'
    expected: 'The heading "OrangeHRM Connectors" is visible'
  - action: 'Look below the heading'
    expected: 'A "Categories" section with connector entries is shown'
tags:
  - regression
  - integrations
  - web
target: web
priority: p3
---
