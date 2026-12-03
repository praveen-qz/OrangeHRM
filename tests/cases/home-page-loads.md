---
id: home-page-loads
title: 'Home page loads with its headline and main calls to action'
persona: default
preconditions:
  - 'OrangeHRM website is reachable at env: BASE_URL (https://orangehrm.com)'
  - 'A fresh browser context is used (no cookies or saved choices)'
steps:
  - action: 'Open the home page "/"'
    expected: 'The page title is "OrangeHRM: All in One HR Software for Businesses | OrangeHRM" and the heading "Streamline All Your HR Needs on One Intuitive Platform" is visible'
  - action: 'Look at the top navigation bar'
    expected: '"Solutions", "Why OrangeHRM", "Resources" and "Company" menus are visible, with "Book a Free Demo" and "Contact Sales" links'
  - action: 'Look at the sign-up area near the headline'
    expected: 'A "Your email address" field is visible'
tags:
  - smoke
  - home
  - web
target: web
priority: p0
---
