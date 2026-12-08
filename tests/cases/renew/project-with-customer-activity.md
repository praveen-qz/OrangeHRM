---
id: project-with-customer-activity
title: 'A project can be set up with a new customer and an activity'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Time > Project Info > Customers and add a customer with a unique name'
    expected: '"Successfully Saved" is shown and the customer is listed'
  - action: 'Open Projects, add a project with a unique name for that customer'
    expected: '"Successfully Saved" is shown and the Activities section is shown'
  - action: 'Add an activity with a unique name'
    expected: '"Successfully Saved" is shown and the activity is listed'
  - action: 'Add an activity with the same name again'
    expected: '"Already exists" is shown'
  - action: 'Delete the project and then the customer created by this test'
    expected: 'Both are removed from their lists'
tags:
  - regression
  - time
  - web
target: web
priority: p1
---
