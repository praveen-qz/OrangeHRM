---
id: open-source-download-options
title: 'Open source page offers cloud and download options for Starter'
persona: default
preconditions:
  - 'OrangeHRM website is reachable at env: BASE_URL (https://orangehrm.com)'
  - 'A fresh browser context is used (no cookies or saved choices)'
  - 'This is a live website: do not submit any form with real or made-up details'
steps:
  - action: 'Open "/open-source-hr-software"'
    expected: 'The heading "Open Source HR Software for Small Businesses" is visible'
  - action: 'Look for the Starter options'
    expected: '"Starter on the Cloud" and "Download Starter" are both offered'
  - action: 'Click "Download Starter"'
    expected: 'The page at "/open-source/register-to-download" opens without a 404 error'
tags:
  - regression
  - open-source
  - web
target: web
priority: p1
---
