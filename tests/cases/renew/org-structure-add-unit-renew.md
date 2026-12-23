---
id: org-structure-add-unit-renew
title: 'An organization unit can be added under the company and removed'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Admin > Organization > Structure and click Edit'
    expected: 'The company tree is shown with a plus icon beside the top unit'
  - action: 'Click the plus icon, then click Save with the form empty'
    expected: '"Required" is shown under Unit Id and Name'
  - action: 'Enter a unique Unit Id and Name and click Save'
    expected: '"Successfully Saved" is shown and the unit appears in the tree'
  - action: 'Delete the unit created by this test and confirm "Yes, Delete"'
    expected: '"Successfully Deleted" is shown and the unit is no longer in the tree'
tags:
  - regression
  - admin
  - web
target: web
priority: p1
---
