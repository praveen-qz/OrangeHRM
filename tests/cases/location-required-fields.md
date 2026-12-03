---
id: location-required-fields
title: 'A location needs a name and a country'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Admin > Organization > Locations and click Add'
    expected: 'The Add Location form is shown'
  - action: 'Click Save with the form empty'
    expected: '"Required" is shown under Name and Country'
tags:
  - regression
  - admin
  - negative
  - web
target: web
priority: p2
---
