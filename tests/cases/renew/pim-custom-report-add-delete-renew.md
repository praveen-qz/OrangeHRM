---
id: pim-custom-report-add-delete-renew
title: 'A PIM report can be defined and deleted'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open PIM > Reports, click Add, then click Save with the form empty'
    expected: '"Required" is shown under Report Name'
  - action: 'Enter a unique report name, add the Personal selection criteria and a display field group with one field, then click Save'
    expected: '"Successfully Saved" is shown and the report page opens'
  - action: 'Return to Reports and search by the report name'
    expected: 'The report is listed'
  - action: 'Delete the report created by this test and confirm "Yes, Delete"'
    expected: '"Successfully Deleted" is shown and it is no longer listed'
tags:
  - regression
  - pim
  - web
target: web
priority: p2
---
