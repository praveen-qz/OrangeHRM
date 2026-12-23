---
id: kpi-add-delete-renew
title: 'A performance KPI can be added for a job title and deleted'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Performance > Configure > KPIs, click Add, then click Save with the form empty'
    expected: '"Required" is shown under Key Performance Indicator and Job Title'
  - action: 'Enter a unique KPI name, pick a Job Title and click Save'
    expected: '"Successfully Saved" is shown and the KPI is listed with that job title'
  - action: 'Delete the KPI created by this test and confirm "Yes, Delete"'
    expected: '"Successfully Deleted" is shown and it is no longer listed'
tags:
  - regression
  - performance
  - web
target: web
priority: p2
---
