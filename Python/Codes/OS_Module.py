import os
if (not os.path.exists("Test")):
    os.mkdir("Test")
for i in range(0, 1000):
    os.rename(f"Test/day{i+1}", f"Test/Tutorial {i+1}")
