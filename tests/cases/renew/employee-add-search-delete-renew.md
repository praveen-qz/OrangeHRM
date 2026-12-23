---
id: employee-add-search-delete-renew
title: 'An employee can be added, found by name and deleted'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open PIM > Add Employee, click Save with the form empty'
    expected: '"Required" is shown for First Name and Last Name'
  - action: 'Enter a unique first and last name and click Save'
    expected: '"Successfully Saved" is shown and Personal Details opens'
  - action: 'Open Employee List and search by the unique first name'
    expected: 'The employee is listed'
  - action: 'Delete the employee created by this test and confirm "Yes, Delete"'
    expected: '"Successfully Deleted" is shown and it is no longer listed'
tags:
  - regression
  - pim
  - web
target: web
priority: p1
---
