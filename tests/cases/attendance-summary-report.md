---
id: attendance-summary-report
title: 'Attendance total summary report can be run'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Time > Reports > Attendance Summary'
    expected: 'Employee Name, Job Title, Sub Unit, Employment Status and Date Range filters are shown'
  - action: 'Click View'
    expected: 'The report area loads results or "No Records Found" without an error'
tags:
  - regression
  - time
  - reports
  - web
target: web
priority: p3
---
