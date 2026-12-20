---
id: work-shift-with-times
title: 'A work shift saves with valid times and rejects an inverted range'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Admin > Job > Work Shifts, click Add, enter a unique name and click Save'
    expected: 'A message asks for the From and To times or the shift is not saved'
  - action: 'Enter a unique name, set From to 14:00 and To to 09:00 and click Save'
    expected: 'A validation message says the To time must be after From'
  - action: 'Set From to 09:00 and To to 17:00 and click Save'
    expected: '"Successfully Saved" is shown and the shift is listed with its hours'
  - action: 'Delete the work shift created by this test and confirm "Yes, Delete"'
    expected: '"Successfully Deleted" is shown and it is no longer listed'
tags:
  - regression
  - admin
  - web
target: web
priority: p2
---
