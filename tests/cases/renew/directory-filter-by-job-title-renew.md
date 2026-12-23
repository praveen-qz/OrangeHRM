---
id: directory-filter-by-job-title-renew
title: 'The Directory can be filtered by job title'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Directory'
    expected: 'The employee cards and the Job Title filter are shown'
  - action: 'Pick any Job Title from the dropdown and click Search'
    expected: 'The record count is shown and every card lists the chosen job title'
  - action: 'Click Reset'
    expected: 'The Job Title filter is cleared and the full set of cards returns'
tags:
  - regression
  - directory
  - web
target: web
priority: p2
---
