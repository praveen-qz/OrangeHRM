---
id: employee-contact-details-persist
title: 'Contact details remain after reload'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Add an employee with a unique name and open Contact Details'
    expected: 'The Contact Details form is shown'
  - action: 'Enter a unique Work Email, a Mobile number and click Save'
    expected: '"Successfully Updated" is shown'
  - action: 'Reload the page'
    expected: 'The Work Email and Mobile number are still as entered'
  - action: 'Delete the employee created by this test and confirm "Yes, Delete"'
    expected: '"Successfully Deleted" is shown and it is no longer listed'
tags:
  - regression
  - pim
  - web
target: web
priority: p2
---
