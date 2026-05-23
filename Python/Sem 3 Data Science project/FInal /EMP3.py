import mysql.connector
from mysql.connector import Error


def connect_to_database():  # Connects to the MySQL database
    """Establish connection to MySQL database."""
    try:
        connection = mysql.connector.connect(
            host="localhost",
            user="root",
            password="vdaqaz123",
            database="EmployeeManagement"
        )
        if connection.is_connected():
            print("Connected to MySQL database.")
        return connection
    except Error as e:
        print(f"Error while connecting to MySQL: {e}")
        exit(1)


def create_table(cursor):  # Creates the Employees table if it doesn't exist
    """Creates the Employees table if it doesn't exist."""
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS Employees (
        EmployeeID VARCHAR(20) PRIMARY KEY,
        Name VARCHAR(100) NOT NULL,
        Contact VARCHAR(15),
        Email VARCHAR(100) NOT NULL,
        Position VARCHAR(50),
        Salary DECIMAL(10, 2)
    );
    """)
    print("Employee table is ready.")


def main_menu():  # Displays the main menu
    """Displays the main menu."""
    print("\n")
    print("EMPLOYEE MANAGEMENT SYSTEM")
    print("\n\nPress '1' >>> To Add Employee Details")
    print("Press '2' >>> To See Employee Details")
    print("Press '3' >>> To Remove an Employee")
    print("Press '4' >>> To Update Employee Details")
    print("Press '5' >>> To Exit the EMS Portal")


def add_employee(cursor, connection):  # Adds a new employee to the database
    """Adds a new employee to the database."""
    emp_id = input("Enter Employee's ID >>> ")
    name = input("Enter Employee's Name >>> ")
    contact = input("Enter Employee's Contact >>> ")
    email = input("Enter Employee's Email >>> ")
    position = input("Enter Employee's Position >>> ")
    salary = input("Enter Employee's Salary >>> ")

    try:
        query = """
        INSERT INTO Employees (EmployeeID, Name, Contact, Email, Position, Salary)
        VALUES (%s, %s, %s, %s, %s, %s);
        """
        cursor.execute(query, (emp_id, name, contact, email, position, salary))
        connection.commit()
        print("\nEmployee has been added successfully.")
    except Error as e:
        print(f"Error: {e}")


def view_employee(cursor):  # Views the details of an employee
    """Views the details of an employee."""
    emp_id = input("Enter Employee's ID >>> ")
    query = "SELECT * FROM Employees WHERE EmployeeID = %s;"
    cursor.execute(query, (emp_id,))
    result = cursor.fetchone()
    if result:
        print("\nEmployee Details:")
        print(f"ID       : {result[0]}")
        print(f"Name     : {result[1]}")
        print(f"Contact  : {result[2]}")
        print(f"Email    : {result[3]}")
        print(f"Position : {result[4]}")
        print(f"Salary   : {result[5]}")
    else:
        print("\nEmployee not found.")


def remove_employee(cursor, connection):  # Removes an employee from the database
    """Removes an employee from the database."""
    emp_id = input("Enter Employee's ID >>> ")
    query = "DELETE FROM Employees WHERE EmployeeID = %s;"
    cursor.execute(query, (emp_id,))
    connection.commit()
    print("\nEmployee has been removed successfully.")


def update_employee(cursor, connection):  # Updates the details of an existing employee
    """Updates the details of an existing employee."""
    emp_id = input("Enter Employee's ID >>> ")
    field_to_update = input(
        "Enter the field to update (Name, Contact, Email, Position, Salary) >>> ")
    new_value = input("Enter the new value >>> ")

    # Handle numeric fields differently
    if field_to_update.lower() in ['salary']:
        query = f"UPDATE Employees SET {
            field_to_update} = %s WHERE EmployeeID = %s;"
        cursor.execute(query, (new_value, emp_id))
    else:
        query = f"UPDATE Employees SET {
            field_to_update} = %s WHERE EmployeeID = %s;"
        cursor.execute(query, (new_value, emp_id))

    connection.commit()
    print("\nEmployee details updated successfully.")


def exit_system(connection):  # Exits the system
    """Exits the system."""
    print("Thank you for using the Employee Management System!")
    if connection.is_connected():
        connection.close()
        print("MySQL connection closed.")
    exit(0)


def main():  # Main function to run the Employee Management System
    """Main function to run the Employee Management System."""
    connection = connect_to_database()  # Connect to MySQL database
    cursor = connection.cursor()

    # Create table if not exists
    create_table(cursor)

    # Main menu loop
    while True:
        main_menu()
        choice = input("\nPlease Enter your choice >>> ")

        if choice == '1':
            add_employee(cursor, connection)
        elif choice == '2':
            view_employee(cursor)
        elif choice == '3':
            remove_employee(cursor, connection)
        elif choice == '4':
            update_employee(cursor, connection)
        elif choice == '5':
            exit_system(connection)
        else:
            print("\nInvalid choice. Please try again.")


if __name__ == "__main__":
    main()
