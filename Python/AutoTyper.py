import pyautogui as p
import time as t
t.sleep(10)

p.write('''
def length_of_longest_substring(s: str) -> int:
    start = 0                # Left boundary of window
    max_length = 0           # To store the result
    used_chars = {}          # To store last seen index of each character

    for i, char in enumerate(s):
        # If the character is already in window, move start just after its last occurrence
        if char in used_chars and start <= used_chars[char]:
            start = used_chars[char] + 1
        else:
            # Update max length
            max_length = max(max_length, i - start + 1)

        # Update the last seen index of the character
        used_chars[char] = i

    return max_length
''')
