#!/usr/bin/env python3
"""A friendly Hello World script with a little personal flair."""

from datetime import datetime


def greet():
    hour = datetime.now().hour
    if hour < 12:
        part_of_day = "morning"
    elif hour < 18:
        part_of_day = "afternoon"
    else:
        part_of_day = "evening"
    print(f"""
Hello, World! Good {part_of_day}! My name is Ming Jer Lee, and I currently live in Annapolis, Maryland.
Over the past few years, I've been using data and software engineering skills to modernize some legacy industries (insurance, construction, and fundraising).
I'm so excited to be part of the program, using AI engineering to support the Department of the Treasury's digital modernization efforts, the same work my accountant wife spends a lot of her time facing.
Want to learn more about me? Visit https://www.mingjerlee.com/
""")


if __name__ == "__main__":
    greet()
