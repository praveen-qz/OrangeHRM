---
id: project-add-delete
title: 'A project can be added for a customer and deleted'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Time > Project Info > Customers and add a customer with a unique name'
    expected: '"Successfully Saved" is shown'
  - action: 'Open Projects, click Add, then click Save with the form empty'
    expected: 'Required messages are shown for Name and Customer Name'
  - action: 'Enter a unique project name, pick that customer and click Save'
    expected: '"Successfully Saved" is shown'
  - action: 'Delete the project and then the customer created by this test'
    expected: 'Both are removed from their lists'
tags:
  - regression
  - time
  - web
target: web
priority: p2
---
