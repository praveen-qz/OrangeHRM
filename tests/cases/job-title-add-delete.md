---
id: job-title-add-delete
title: 'Job titles must be unique and can be added and deleted'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Admin > Job > Job Titles, click Add, then click Save with the form empty'
    expected: '"Required" is shown under Job Title'
  - action: 'Enter a unique job title and click Save'
    expected: '"Successfully Saved" is shown and the title is listed'
  - action: 'Click Add and enter the same job title again'
    expected: '"Already exists" is shown under Job Title'
  - action: 'Return to the list, delete the new title and confirm'
    expected: '"Successfully Deleted" is shown and the title is gone'
tags:
  - regression
  - admin
  - web
target: web
priority: p1
---
