---
id: job-title-lifecycle
title: 'Job title can be added, kept unique, renamed and deleted'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Admin > Job > Job Titles, click Add, then click Save with the form empty'
    expected: '"Required" is shown under Job Title'
  - action: 'Enter a unique job title and click Save'
    expected: '"Successfully Saved" is shown and the new title is listed'
  - action: 'Click Add and enter the same title again'
    expected: '"Already exists" is shown under Job Title'
  - action: 'Click Cancel, edit the new entry, change its title to another unique value and click Save'
    expected: '"Successfully Updated" is shown and only the new title is listed'
  - action: 'Delete the entry created by this test and confirm "Yes, Delete"'
    expected: '"Successfully Deleted" is shown and it is no longer listed'
tags:
  - regression
  - admin
  - web
target: web
priority: p1
---
