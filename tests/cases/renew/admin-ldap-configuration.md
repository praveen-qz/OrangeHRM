---
id: admin-ldap-configuration
title: 'LDAP configuration page is displayed'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Admin > Configuration > LDAP Configuration'
    expected: 'The LDAP Configuration page is shown'
  - action: 'Check the form'
    expected: 'Server settings fields are shown'
tags:
  - regression
  - admin
  - web
target: web
priority: p2
---
