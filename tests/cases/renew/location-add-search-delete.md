---
id: location-add-search-delete
title: 'A location can be added, filtered and deleted'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Admin > Organization > Locations, click Add, enter a unique name, pick a country and click Save'
    expected: '"Successfully Saved" is shown and the location is listed'
  - action: 'Search by the new name'
    expected: 'Exactly that location is listed with the chosen country'
  - action: 'Click Reset'
    expected: 'The search field is cleared and the full list returns'
  - action: 'Search by the new name again'
    expected: 'The location is listed'
  - action: 'Delete the location created by this test and confirm "Yes, Delete"'
    expected: '"Successfully Deleted" is shown and it is no longer listed'
tags:
  - regression
  - admin
  - web
target: web
priority: p1
---
