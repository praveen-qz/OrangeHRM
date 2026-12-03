---
id: roi-calculator-estimate
title: 'ROI calculator shows an estimate in the currency of the chosen region'
persona: default
preconditions:
  - 'OrangeHRM website is reachable at env: BASE_URL (https://orangehrm.com)'
  - 'A fresh browser context is used (no cookies or saved choices)'
steps:
  - action: 'Open "/hr-software-calculator"'
    expected: '"United States" is selected and an estimate in USD is shown'
  - action: 'Click "United Kingdom"'
    expected: 'The estimate is shown in pounds (GBP)'
  - action: 'Set "Total employees" to 0 and leave the field'
    expected: 'The message "Enter a number between 1 and 100,000" is shown'
tags:
  - regression
  - calculator
  - web
target: web
priority: p1
---
