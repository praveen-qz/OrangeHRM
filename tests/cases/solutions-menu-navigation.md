---
id: solutions-menu-navigation
title: 'Solutions menu opens on hover and leads to HR Administration'
persona: default
preconditions:
  - 'OrangeHRM website is reachable at env: BASE_URL (https://orangehrm.com)'
  - 'A fresh browser context is used (no cookies or saved choices)'
steps:
  - action: 'Open the home page "/" on a desktop-sized window'
    expected: 'The Solutions submenu links are hidden'
  - action: 'Hover over "Solutions" in the top navigation'
    expected: 'The menu opens and shows "HR Administration"'
  - action: 'Click "HR Administration"'
    expected: 'The page at "/solutions/people-management/hr-administration" opens'
tags:
  - smoke
  - navigation
  - web
target: web
priority: p0
---
