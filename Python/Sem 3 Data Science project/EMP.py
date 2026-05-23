import os


class MainMenu:  # Main Menu Class
    def menu(self):  # Method to display the Main Menu
        print("\n")  # Printing a new line
        print("EMPLOYEE MANAGEMENT SYSTEM")
        print("\n\nPress '1' >>> To Add Employee Details")
        print("Press '2' >>> To See Employee Details ")
        print("Press '3' >>> To Remove an Employee")
        print("Press '4' >>> To Update Employee Details")
        print("Press '5' >>> To Exit the EMS Portal")


class Employee_Add:  # Class to add Employee Details
    def create_file(self):  # Method to Create a File and Add Employee Details
        emp = EmployDetail()  # Creating an object of EmployDetail Class
        emp.get_info()  # Calling the get_info Method

        try:  # Try Block
            filename = f"file{emp.employ_id}.txt"  # Creating a new File
            if not os.path.exists(filename):  # If the file doesn't already exist
                with open(filename, "w") as f:  # Creating the file
                    f.write(f"Employee ID       >>> {emp.employ_id}\n")
                    f.write(f"Employee Name     >>> {emp.name}\n")
                    f.write(f"Employee Contact  >>> {emp.employ_contact}\n")
                    f.write(f"Email Information >>> {emp.email}\n")
                    f.write(f"Employee position >>> {emp.position}\n")
                    f.write(f"Employee Salary   >>> {emp.employ_salary}")
                print("\nEmployee has been Added :)\n")
            else:
                print("\nEmployee already exists :(")

        except Exception as e:
            print(e)  # Printing the Exception


class EmployDetail:  # Class to get Employee Details
    def __init__(self):
        self.name = ""
        self.email = ""
        self.position = ""
        self.employ_id = ""
        self.employ_salary = ""
        self.employ_contact = ""

    def get_info(self):  # Method to get Employee Details
        self.name = input("Enter Employee's name >>> ")
        self.employ_id = input("Enter Employee's ID >>> ")
        self.email = input("Enter Employee's Email ID >>> ")
        self.position = input("Enter Employee's Position >>> ")
        self.employ_contact = input("Enter Employee contact Info >>> ")
        self.employ_salary = input("Enter Employee's Salary >>> ")


class Employee_Show:  # Class to View Employee Details
    def view_file(self, emp_id):  # Method to View the File
        filename = f"file{emp_id}.txt"  # Creating a new File
        if os.path.exists(filename):
            with open(filename, "r") as f:
                print(f.read())  # Print the file content
        else:
            print(f"Employee with ID {emp_id} does not exist.")


class Employee_Remove:  # Class to Remove Employee Details
    def remove_file(self, emp_id):  # Method to Remove the File
        filename = f"file{emp_id}.txt"
        if os.path.exists(filename):  # If the File Exists
            os.remove(filename)  # Deleting the file
            print("\nEmployee has been removed Successfully")
        else:  # If the File does not Exists
            print("\nEmployee does not exist :(")


class Employee_Update:  # Class to Update Employee Details
    def update_file(self, emp_id, old_info, new_info):  # Method to Update the File
        filename = f"file{emp_id}.txt"
        if os.path.exists(filename):
            with open(filename, "r") as file:
                file_content = file.read()  # Read the file content

            file_content = file_content.replace(
                old_info, new_info)  # Replace old info with new

            with open(filename, "w") as file:
                file.write(file_content)  # Write updated content back to file

            print("Employee details updated successfully.")
        else:
            print(f"Employee with ID {emp_id} does not exist.")


class CodeExit:  # Class to Exit the Code
    def out(self):  # Method to Exit the Code
        print("Thank you for using :) ")
        exit(0)


class EmployManagementSystem:  # Main Class
    def main(self):  # Main Method
        emp_show = Employee_Show()  # Creating an object of Employee_Show Class
        main_menu = MainMenu()  # Creating an object of MainMenu Class

        main_menu.menu()  # Calling the menu Method

        while True:
            # Taking input from the User
            choice = int(input("\nPlease Enter choice >>> "))

            if choice == 1:  # Add Employee
                emp_add = Employee_Add()  # Creating an object of Employee_Add Class
                emp_add.create_file()
                main_menu.menu()

            elif choice == 2:  # View Employee
                emp_id = input("\nPlease Enter Employee's ID >>> ")
                emp_show.view_file(emp_id)
                input("\nPress Enter to Continue...")
                main_menu.menu()

            elif choice == 3:  # Remove Employee
                emp_id = input("\nPlease Enter Employee's ID >>> ")
                emp_remove = Employee_Remove()  # Creating an object of Employee_Remove Class
                emp_remove.remove_file(emp_id)
                input("\nPress Enter to Continue...")
                main_menu.menu()

            elif choice == 4:  # Update Employee
                emp_id = input("\nPlease Enter Employee's ID >>> ")
                emp_show.view_file(emp_id)  # Viewing the File
                old_info = input(
                    "Please Enter the detail you want to Update >>> ")
                new_info = input("Please Enter the Updated Info >>> ")
                emp_update = Employee_Update()  # Creating an object of Employee_Update Class
                emp_update.update_file(emp_id, old_info, new_info)
                input("\nPress Enter to Continue...")
                main_menu.menu()

            elif choice == 5:  # Exit
                code_exit = CodeExit()  # Creating an object of CodeExit Class
                code_exit.out()


# Running the Employ Management System
if __name__ == "__main__":
    ems = EmployManagementSystem()  # Creating an object of EmployManagementSystem Class
    ems.main()  # Running the Main Method
