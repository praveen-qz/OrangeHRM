---
id: holiday-add-search-delete
title: 'A holiday can be added, found by date range and deleted'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Leave > Configure > Holidays, click Add, then click Save with the form empty'
    expected: 'Required messages are shown for Name and Date'
  - action: 'Enter a unique name and a date in the current leave period and click Save'
    expected: '"Successfully Saved" is shown'
  - action: 'Search a date range that contains that date'
    expected: 'The holiday is listed'
  - action: 'Search a date range that does not contain it'
    expected: 'The holiday is not listed'
  - action: 'Search the containing range again and delete the holiday'
    expected: '"Successfully Deleted" is shown and it is no longer listed'
tags:
  - regression
  - leave
  - web
target: web
priority: p2
---
