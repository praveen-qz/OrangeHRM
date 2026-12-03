---
id: careers-job-openings
title: 'Careers page shows current job openings'
persona: default
preconditions:
  - 'OrangeHRM website is reachable at env: BASE_URL (https://orangehrm.com)'
  - 'A fresh browser context is used (no cookies or saved choices)'
steps:
  - action: 'Open "/company/careers"'
    expected: 'The heading "Grow with OrangeHRM" is visible'
  - action: 'Scroll to "Job Openings"'
    expected: 'The embedded job list loads and shows vacancies or a clear message that there are none'
tags:
  - regression
  - company
  - web
target: web
priority: p2
---
