---
id: buzz-post-like-delete
title: 'A Buzz post can be liked and deleted'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Buzz, type a unique message and click Post'
    expected: '"Successfully Saved" is shown and the post appears at the top of the feed'
  - action: 'Click the like icon on that post'
    expected: 'The like count shows 1'
  - action: 'Click the like icon again'
    expected: 'The like count is cleared'
  - action: 'Open the post menu, choose Delete Post and confirm'
    expected: '"Successfully Deleted" is shown and it is no longer listed'
tags:
  - regression
  - buzz
  - web
target: web
priority: p2
---
