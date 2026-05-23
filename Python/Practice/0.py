import pandas as pd

# 1. Creating a DataFrame
# Creating a DataFrame from a dictionary

df = pd.DataFrame({'Name': ['Alice', 'Bob', 'Charlie'],
                   'Age': [25, 30, 35],
                   'Score': [85.5, 90.0, 88.0]})


# 2. Inspecting Data
# Display the first n rows (default is 5)
print(df.head(3))
