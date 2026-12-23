---
id: claim-expense-type-lifecycle-renew
title: 'A claim expense type can be added, renamed and deleted'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Claim > Configuration > Expense Types, click Add, then click Save with the form empty'
    expected: '"Required" is shown under Name'
  - action: 'Enter a unique expense type name and click Save'
    expected: '"Successfully Saved" is shown and the expense type is listed'
  - action: 'Edit the new expense type, change its name to another unique value and click Save'
    expected: '"Successfully Updated" is shown and only the new name is listed'
  - action: 'Delete the expense type created by this test and confirm "Yes, Delete"'
    expected: '"Successfully Deleted" is shown and it is no longer listed'
tags:
  - regression
  - claim
  - web
target: web
priority: p1
---
