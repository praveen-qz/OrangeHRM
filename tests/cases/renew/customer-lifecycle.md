---
id: customer-lifecycle
title: 'A time customer can be added, kept unique, edited and deleted'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Time > Project Info > Customers, click Add, then click Save with the form empty'
    expected: '"Required" is shown under Name'
  - action: 'Enter a unique customer name and click Save'
    expected: '"Successfully Saved" is shown and the customer is listed'
  - action: 'Click Add and enter the same name again'
    expected: '"Already exists" is shown under Name'
  - action: 'Click Cancel, edit the new customer, add a description and click Save'
    expected: '"Successfully Updated" is shown and the customer is still listed'
  - action: 'Delete the customer created by this test and confirm "Yes, Delete"'
    expected: '"Successfully Deleted" is shown and it is no longer listed'
tags:
  - regression
  - time
  - web
target: web
priority: p2
---
