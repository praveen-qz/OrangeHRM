---
id: claim-event-lifecycle-renew
title: 'A claim event can be added, kept unique and deleted'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Claim > Configuration > Events, click Add, then click Save with the form empty'
    expected: '"Required" is shown under Event Name'
  - action: 'Enter a unique event name and click Save'
    expected: '"Successfully Saved" is shown and the event is listed'
  - action: 'Click Add and enter the same event name again'
    expected: '"Already exists" is shown under Event Name'
  - action: 'Delete the event created by this test and confirm "Yes, Delete"'
    expected: '"Successfully Deleted" is shown and it is no longer listed'
tags:
  - regression
  - claim
  - web
target: web
priority: p1
---
