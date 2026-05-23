import pickle
import csv
import pandas as pd

# === TEXT FILE ===
print("=== TEXT FILE ===")

# Writing to a text file
# Opening the file in write mode ('w') will create it if it doesn't exist or overwrite it if it does.
with open("text_file.txt", "w") as file:
    file.write("Hello, World!\n")  # Writing a string to the file
    # Writing another line to the file
    file.write("This is a text file example.\n")

# Read the entire file content
with open("text_file.txt", "r") as file:  # Opening the file in read mode ('r')
    print("Read Entire File:")
    print(file.read())  # Read and print the entire content of the file

# Read one line
with open("text_file.txt", "r") as file:
    print("\nRead One Line:")
    print(file.readline())  # Read and print the first line of the file

# Read all lines into a list
with open("text_file.txt", "r") as file:
    print("\nRead All Lines:")
    print(file.readlines())  # Read and print all lines as a list of strings

# Appending to the file
# Open the file in append mode ('a') to add content without overwriting existing data
with open("text_file.txt", "a") as file:
    file.write("Adding another line.\n")  # Append a new line to the file

# Using seek and tell to manipulate the file pointer position
with open("text_file.txt", "r") as file:
    file.seek(7)  # Move pointer to the 7th character in the file
    print("\nUsing seek and tell:")
    # Display the current position of the file pointer
    print(f"Pointer position after seek: {file.tell()}")
    # Read and print content starting from the new pointer position
    print(file.read())

# Truncating the file
# Opening the file in write mode and truncating it to 5 characters
with open("text_file.txt", "w") as file:
    file.write("Short text.\n")  # Writing new content to the file
    file.truncate(5)  # Truncate the file to the first 5 characters

# === BINARY FILE ===
print("\n=== BINARY FILE ===")

# Writing binary data
# Opening the file in write-binary mode ('wb') to store binary data
with open("binary_file.bin", "wb") as file:
    file.write(b"Binary Data Example\n")  # Writing bytes to the binary file

# Reading binary data
with open("binary_file.bin", "rb") as file:  # Opening the file in read-binary mode ('rb')
    print("Read Entire Binary File:")
    print(file.read())  # Read and print the entire binary file content

# Appending binary data
# Opening the file in append-binary mode ('ab') to add binary data without overwriting
with open("binary_file.bin", "ab") as file:
    file.write(b"More binary data.\n")  # Append more binary data

# Using seek and tell in binary files
with open("binary_file.bin", "rb") as file:
    file.seek(6)  # Move pointer to the 6th byte
    print("\nUsing seek and tell in Binary File:")
    # Show the position of the pointer after seek
    print(f"Pointer position after seek: {file.tell()}")
    # Read and print the content from the current pointer position
    print(file.read())

# Using pickle to serialize and deserialize Python objects
print("\n=== PICKLE MODULE ===")

# Python object to be serialized (convert into binary format)
data = {"name": "Alice", "age": 25, "city": "New York"}

# Serialize the object (convert to binary and write to file)
with open("data.pkl", "wb") as file:
    # Serialize and write the dictionary to the pickle file
    pickle.dump(data, file)
    print("Serialized data:", data)

# Deserialize the object (read from file and convert back to Python object)
with open("data.pkl", "rb") as file:
    loaded_data = pickle.load(file)  # Read the binary data and deserialize it
    # Print the deserialized Python object
    print("Deserialized data:", loaded_data)


# === CSV FILE ===
print("\n=== CSV FILE ===")

# Writing to a CSV file using the csv module
with open("data.csv", "w", newline='') as file:  # Use newline='' to avoid extra newlines in CSV
    writer = csv.writer(file)  # Create a CSV writer object
    writer.writerow(["Name", "Age", "City"])  # Writing header row
    writer.writerow(["Alice", 25, "New York"])  # Writing data row
    writer.writerow(["Bob", 30, "Los Angeles"])  # Another data row

# Reading the CSV file using csv module
with open("data.csv", "r") as file:
    reader = csv.reader(file)  # Create a CSV reader object
    print("CSV File Content:")
    for row in reader:
        print(row)  # Print each row of the CSV file

# Using DictWriter and DictReader to write and read CSV files as dictionaries
data = [{"Name": "Charlie", "Age": 35, "City": "Chicago"}]
with open("data_dict.csv", "w", newline='') as file:
    fieldnames = ["Name", "Age", "City"]  # Define the header fields
    # Create a DictWriter object
    writer = csv.DictWriter(file, fieldnames=fieldnames)
    writer.writeheader()  # Write header row
    writer.writerows(data)  # Write data as dictionaries

with open("data_dict.csv", "r") as file:
    reader = csv.DictReader(file)  # Create a DictReader object
    print("\nCSV File Content using DictReader:")
    for row in reader:
        print(row)  # Print each row as a dictionary


# === CSV FILE HANDLING WITH PANDAS ===
print("\n=== CSV FILE HANDLING WITH PANDAS ===")

# Creating a DataFrame from a dictionary
df = pd.DataFrame({
    "Name": ["Alice", "Bob", "Charlie"],
    "Age": [25, 30, 35],
    "City": ["New York", "Los Angeles", "Chicago"]
})

# Writing a pandas DataFrame to a CSV file
# index=False to exclude row indices from the CSV
df.to_csv("pandas_data.csv", index=False)
print("\nDataFrame written to pandas_data.csv:")

# Reading the CSV file into a pandas DataFrame
df_read = pd.read_csv("pandas_data.csv")
print("\nDataFrame read from pandas_data.csv:")
print(df_read)  # Print the entire DataFrame

# Filtering the DataFrame (Age > 25)
print("\nFiltered DataFrame (Age > 25):")
print(df_read[df_read["Age"] > 25])  # Filter rows where Age > 25

# Adding a new column 'Country' to the DataFrame
df_read["Country"] = "USA"
print("\nDataFrame after adding 'Country' column:")
print(df_read)  # Print the updated DataFrame

# Saving the updated DataFrame to a new CSV file
df_read.to_csv("pandas_data_updated.csv", index=False)
print("\nUpdated DataFrame saved to pandas_data_updated.csv")
