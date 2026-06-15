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
  console.log(`Hello, World! Good ${partOfDay} from JavaScript ✨`);
}

greet();
