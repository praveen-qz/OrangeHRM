---
id: employee-contact-email-validation
title: 'Contact details reject bad emails and keep good ones'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Add an employee with a unique name and open the Contact Details tab'
    expected: 'The Contact Details form is shown'
  - action: 'Enter "not-an-email" as Work Email'
    expected: 'A message about the expected email format is shown'
  - action: 'Enter the same valid address as both Work Email and Other Email'
    expected: 'A message says the address already exists'
  - action: 'Use two different unique addresses, save and reload'
    expected: 'Both addresses are kept'
  - action: 'Delete the employee created by this test and confirm "Yes, Delete"'
    expected: '"Successfully Deleted" is shown and it is no longer listed'
tags:
  - regression
  - pim
  - web
target: web
priority: p2
---
