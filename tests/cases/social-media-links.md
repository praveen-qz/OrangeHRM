---
id: social-media-links
title: 'Footer social icons point to the official OrangeHRM profiles'
persona: default
preconditions:
  - 'OrangeHRM website is reachable at env: BASE_URL (https://orangehrm.com)'
  - 'A fresh browser context is used (no cookies or saved choices)'
steps:
  - action: 'Open the home page "/" and scroll to the footer'
    expected: 'Facebook, LinkedIn, X, YouTube and Instagram icons are visible'
  - action: 'Click each icon in turn'
    expected: 'Each opens the OrangeHRM profile on that network in a new tab'
tags:
  - regression
  - footer
  - web
target: web
priority: p3
---
