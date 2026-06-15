#!/usr/bin/env node
// A friendly Hello World script with a little personal flair.

function greet() {
  const hour = new Date().getHours();
  let partOfDay;
  if (hour < 12) {
    partOfDay = "morning";
  } else if (hour < 18) {
    partOfDay = "afternoon";
  } else {
    partOfDay = "evening";
  }
  console.log(`
Hello, World! Good ${partOfDay}! My name is Ming Jer Lee, and I currently live in Annapolis, Maryland.
Over the past few years, I've been using data and software engineering skills to modernize some legacy industries (insurance, construction, and fundraising).
I'm so excited to be part of the program, using AI engineering to support the Department of the Treasury's digital modernization efforts, the same work my accountant wife spends a lot of her time facing.
Want to learn more about me? Visit https://www.mingjerlee.com/
`);
}

greet();
