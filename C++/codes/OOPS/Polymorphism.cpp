// Polymorphism in C++

// Types of Polymorphism -->

// #1 --> Compile time polymorphism
// #2 --> Run time polymorphism

#include <iostream>
using namespace std;

// # Compile time polymorphism --> Compile-time polymorphism is achieved through function overloading and operator overloading.

// Function overloading --> functions with same name but diff parameters.

class A
{
public:
    void sayhello()
    {
        cout << "Hello Ji !!!" << endl;
    }
    void sayhello(string name)
    {
        cout << "Hello " << name << " !!!" << endl;
    }
    int sayhello(string name, int n)
    {
        cout << "Hello " << name << " !!! : " << n << endl;
    }
};

// Operator overloading --> Operator overloading is a compile-time polymorphism in which the operator is overloaded to provide the special meaning to the user-defined data type.

class Point
{
private:
    int x, y;

public:
    // Constructor to initialize point
    Point(int x = 0, int y = 0) : x(x), y(y) {}

    // Overload the + operator
    Point operator+(const Point &p) const
    {
        Point temp;
        temp.x = this->x + p.x;
        temp.y = this->y + p.y;
        return temp;
    }

    // Method to display point coordinates
    void display() const
    {
        cout << "(" << x << ", " << y << ")" << endl;
    }
};

// # Run time Polymorphism --> Runtime polymorphism is achieved through inheritance and virtual functions.

// Method Overriding -->
class Base
{
public:
    virtual void display()
    {
        cout << "Display of Base" << endl;
    }
};

class Derived : public Base
{
public:
    void display() override
    {
        cout << "Display of Derived" << endl;
    }
};

int main()
{
    // #1 --> Compile time polymorphism
    // Function overloading

    cout << endl
         << "# Compile time Polymorphism -->" << endl
         << endl
         << "Function overloading -->" << endl;
    A obj;
    obj.sayhello();
    obj.sayhello("Moksh");
    obj.sayhello("Moksh", 11);

    // Operator overloading
    cout << endl
         << "Operator overloading -->" << endl;
    Point p1(1, 2), p2(3, 4);

    // Use overloaded + operator to add points
    Point p3 = p1 + p2;

    // Display result
    cout << "Point 1: ";
    p1.display();
    cout << "Point 2: ";
    p2.display();
    cout << "Sum of points: ";
    p3.display();

    // # Run time Polymorphism -->

    // Method Overriding -->

    cout << endl
         << "# Run time Polymorphism -->" << endl
         << endl
         << "Method Overriding -->" << endl;
    Base *basePtr;
    Derived derivedObj;
    basePtr = &derivedObj;

    basePtr->display(); // Output: Display of Derived
    return 0;
}