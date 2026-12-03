---
id: claim-submit-form
title: 'Submit Claim shows the claim request form'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Claim > Submit Claim'
    expected: 'Event, Currency and Remarks fields and a Create button are shown'
  - action: 'Click Create with the form empty'
    expected: 'Required messages are shown under Event and Currency'
tags:
  - regression
  - claim
  - web
target: web
priority: p2
---
