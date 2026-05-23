// ENCAPSULATION IN C++

/*
Encapsulation is a fundamental concept in object-oriented programming (OOP) that combines data and methods that operate on that data into a single unit called a class. In C++, encapsulation is implemented using access specifiers: public, private, and protected.

Here's a breakdown of these access specifiers:

# public: Members declared as public are accessible from outside the class.
# private: Members declared as private are only accessible within the class itself.
# protected: Members declared as protected are accessible within the class and by derived class instances.


Encapsulation helps in data hiding, ensuring that the internal representation of an object is hidden from the outside. Only the methods defined within the class can access and modify the object's data, providing control over how data is accessed and modified.
*/

#include <iostream>
using namespace std;

class Person
{
private:
    string name;
    int age;

public:
    // Constructor
    Person(string n, int a)
    {
        name = n;
        age = a;
    }

    // Getter for name
    string getName()
    {
        return name;
    }

    // Setter for name
    void setName(string n)
    {
        name = n;
    }

    // Getter for age
    int getAge()
    {
        return age;
    }

    // Setter for age
    void setAge(int a)
    {
        if (a >= 0)
        {
            age = a;
        }
        else
        {
            cout << "Age cannot be negative." << endl;
        }
    }

    // Method to display person details
    void display()
    {
        cout << "Name: " << name << ", Age: " << age << endl;
    }
};

int main()
{
    // Create an object of Person
    Person p1("Alice", 30);

    // Access public methods to get and set private members
    cout << "Initial state: " << endl;
    p1.display();

    p1.setName("Bob");
    p1.setAge(25);

    cout << "Updated state: " << endl;
    p1.display();

    return 0;
}

/*
Explanation -->

Private Members: name and age are private members of the class Person. They cannot be accessed directly from outside the class.

Public Methods: The methods getName, setName, getAge, setAge, and display are public and can be accessed from outside the class to interact with the private members.

Data Hiding: The internal representation of name and age is hidden from the outside. They can only be accessed and modified through the public methods, which can include validation (e.g., ensuring age is not negative).

Encapsulation ensures that the internal state of an object is protected and can only be modified through well-defined interfaces, promoting maintainability and robustness in software design.
*/