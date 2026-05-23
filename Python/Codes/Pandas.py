import pandas as pd

# 1. Creating a DataFrame
# Creating a DataFrame from a dictionary

df = pd.DataFrame({'Name': ['Alice', 'Bob', 'Charlie'],
                   'Age': [25, 30, 35],
                   'Score': [85.5, 90.0, 88.0]})
print(df)

# 2. Inspecting Data
# Display the first n rows (default is 5)
print(df.head(3))

# Display the last n rows
print(df.tail(2))

# Provides a summary of the DataFrame
print(df.info())

# Generates summary statistics for numerical columns
print(df.describe())

# Returns the dimensions of the DataFrame (rows, columns)
print(df.shape)

# Lists column names
print(df.columns)

# Displays data types of each column
print(df.dtypes)

# maximum value of each column
print(df.max())

# minimum value of each column
print(df.min())

# mean value of each column (only for numeric columns)
print(df.select_dtypes(include=['number']).mean())

# median value of each column (only for numeric columns)
print(df.select_dtypes(include=['number']).median())

# standard deviation of each column (only for numeric columns)
print(df.select_dtypes(include=['number']).std())

# random sample of the data frame
print(df.sample(2))

# 3. Selecting Data
# Selecting a column
print(df['Age'])

# Selecting multiple columns
print(df[['Name', 'Score']])

# Selecting rows by index using labels
print(df.loc[0])

# Selecting rows by position
print(df.iloc[1])

# 4. Filtering Data
# Filter rows based on a condition
print(df[df['Age'] > 28])

# Filter rows based on multiple conditions
print(df[(df['Age'] > 28) & (df['Score'] > 85)])

# 5. Modifying Data
# Add a new column
df['Grade'] = ['A', 'B', 'A']
print(df)

# Modify an existing column
df['Score'] = df['Score'] + 5
print(df)

# Drop a column
df = df.drop('Grade', axis=1)  # axis=1 for columns
print(df)

# Drop a row
df = df.drop(0, axis=0)  # axis=0 for rows
print(df)

# drops all columns with missing values
df = df.dropna(axis=1)

# 6. Handling Missing Data
# Check for missing values
print(df.isnull())

# Fill missing values with 0
df = df.fillna(0)
print(df)

# Drop rows with missing values
df = df.dropna()
print(df)

# 7. Grouping and Aggregation
# Group by a column and calculate the mean of another column
grouped = df.groupby('Name')['Score'].mean()
print(grouped)

# Aggregate multiple statistics
agg = df.groupby('Name').agg({'Score': ['mean', 'max']})
print(agg)

# 8. Merging and Joining
# Example of merging two DataFrames
df1 = pd.DataFrame({'ID': [1, 2], 'Name': ['Alice', 'Bob']})
df2 = pd.DataFrame({'ID': [1, 2], 'Score': [85, 90]})
merged = pd.merge(df1, df2, on='ID')
print(merged)

# Concatenate DataFrames
concatenated = pd.concat([df1, df2], axis=0)
print(concatenated)

# 9. Exporting and Importing
# Save DataFrame to CSV
df.to_csv('data.csv', index=False)

# Read a CSV file
df = pd.read_csv('data.csv')
print(df)

# 10. Sorting
# Sort by values
sorted_df = df.sort_values('Score', ascending=False)
print(sorted_df)

# Sort by index
sorted_index_df = df.sort_index()
print(sorted_index_df)

# 11. Data reshaping
# Pivot the DataFrame
pivot = df.pivot(index='Name', columns='Age', values='Score')
print(pivot)

# Melt the DataFrame
melted = pd.melt(df, id_vars=['Name'], value_vars=[
                 'Age', 'Score'], var_name='Attribute', value_name='Value')
print(melted)

# Stack the DataFrame
stacked = df.stack()
print(stacked)

# Unstack the DataFrame
unstacked = stacked.unstack()
print(unstacked)

# Sample data for additional analysis
data1 = {
    'A': [1, 2, 3, 4, 5],
    'B': [10, 20, 30, 40, 50],
    'C': [100, 200, 300, 400, 500]
}

# Create DataFrame
df1 = pd.DataFrame(data1)

# Compute sum of values
print("Sum of values in each column:")
print(df1.sum())

# Compute mean of values
print("\nMean of values in each column:")
print(df1.mean())

# Compute median of values
print("\nMedian of values in each column:")
print(df1.median())

# Count of non-null values
print("\nCount of non-null values in each column:")
print(df1.count())

# Find minimum value in each column
print("\nMinimum value in each column:")
print(df1.min())

# Find maximum value in each column
print("\nMaximum value in each column:")
print(df1.max())

# Compute standard deviation
print("\nStandard deviation of values in each column:")
print(df1.std())

# Compute variance
print("\nVariance of values in each column:")
print(df1.var())

# Compute product of values
print("\nProduct of values in each column:")
print(df1.prod())

# Generate descriptive statistics
print("\nDescriptive statistics for each column:")
print(df1.describe())
