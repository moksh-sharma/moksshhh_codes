import mysql.connector
from mysql.connector import Error
try:
    connection = mysql.connector.connect(
        host="localhost",  # Change to your MySQL host if needed
        user="root",       # Replace with your MySQL username
        password="vdaqaz123",  # Replace with your MySQL password
        database="EmployeeManagement"  # Replace with your database name
    )
    if connection.is_connected():
        print("Connected to MySQL database.")
except Error as e:
    print(f"Error while connecting to MySQL: {e}")
    exit(1)
