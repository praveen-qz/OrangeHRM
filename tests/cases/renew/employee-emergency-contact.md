---
id: employee-emergency-contact
title: 'An emergency contact needs a phone number and can be removed'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Add an employee with a unique name, open Emergency Contacts and click Add'
    expected: 'The contact form is shown'
  - action: 'Enter only Name and Relationship and click Save'
    expected: 'A message asks for at least one phone number'
  - action: 'Enter a mobile number and click Save'
    expected: '"Successfully Saved" is shown and the contact is listed'
  - action: 'Delete the contact and confirm'
    expected: 'The contact is no longer listed'
  - action: 'Delete the employee created by this test and confirm "Yes, Delete"'
    expected: '"Successfully Deleted" is shown and it is no longer listed'
tags:
  - regression
  - pim
  - web
target: web
priority: p2
---
