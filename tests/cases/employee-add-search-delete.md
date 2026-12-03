---
id: employee-add-search-delete
title: 'A new employee can be added, found and deleted'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open PIM > Add Employee, enter a first name, a unique last name and a unique Employee Id, then click Save'
    expected: '"Successfully Saved" is shown and the Personal Details page opens'
  - action: 'Open PIM > Employee List and search by that Employee Id'
    expected: 'Exactly that employee is listed'
  - action: 'Click the delete icon on the row and confirm "Yes, Delete"'
    expected: '"Successfully Deleted" is shown and the employee is no longer listed'
tags:
  - smoke
  - pim
  - web
target: web
priority: p0
---
