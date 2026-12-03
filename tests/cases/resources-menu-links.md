---
id: resources-menu-links
title: 'Resources menu leads to the library pages'
persona: default
preconditions:
  - 'OrangeHRM website is reachable at env: BASE_URL (https://orangehrm.com)'
  - 'A fresh browser context is used (no cookies or saved choices)'
steps:
  - action: 'Open the home page "/" and hover over "Resources"'
    expected: 'The menu shows "eBooks", "Blog", "The HR Dictionary", "Webinars" and "Events"'
  - action: 'Open "Webinars" and then "Events" from the menu'
    expected: 'Each page loads without a 404 error'
tags:
  - regression
  - navigation
  - web
target: web
priority: p2
---
