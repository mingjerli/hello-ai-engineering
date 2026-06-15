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
    print(f"Hello, World! Good {part_of_day} from Python 🐍")


if __name__ == "__main__":
    greet()
