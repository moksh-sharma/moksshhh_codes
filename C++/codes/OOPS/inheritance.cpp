#include <iostream>
using namespace std;

// Single inheritance -->
class parent
{
public:
    parent()
    {
        cout << "Parent class call" << endl;
    }
};

// child class inheritance from parent class
class child : public parent
{
public:
    child()
    {
        cout << "Child class call" << endl;
    }
};

// Multi-Level Inheritance -->

class grandchild1 : public child
{
public:
    grandchild1()
    {
        cout << "Grandchild 1 class call" << endl;
    }
};

class grandchild2 : public grandchild1 // grandchild2 --> grandchild1 --> child --> parent --> Multi-Level Inheritance

{
public:
    grandchild2()
    {
        cout << "Grandchild 2 class call" << endl;
    }
};

// Multiple inheritance -->
class parent1
{
public:
    parent1()
    {
        cout << "Parent 1 class call" << endl;
    }

    // Access modifiers and inheritance
private: // cannot be accessed in any inherited class or outside except the parent or super class
    string name;
};

class parent2
{
public:
    parent2()
    {
        cout << "Parent 2 class call" << endl;
    }

    // Access modifiers and inheritance
protected: // cannot be used outside the parent or derived classes
    int age;

    // getter
    void getAge()
    {
        cout << "Getter call!" << endl
             << "The age is : " << age << endl;
    }

    // setter
    void setAge(int a)
    {
        age = a;
    }
};

// child1 inheritance from parent1 and parent2 classes
class child1 : public parent1, public parent2
{
public:
    child1()
    {
        cout << "Child 1 class call" << endl;

        // Accessing protected content from parent 2 class
        cout << "Setter call!" << endl;
        setAge(10);
        getAge();
    }
};

// grandchild inheritance from child1 class --> inheritance from parent1 and parent 2 classes
class grandchild : public child1
{
public:
    grandchild()
    {
        cout << "Grandchild class call" << endl;
    }
};

int main()
{

    cout << endl
         << "Single Inheritance -->" << endl
         << endl;
    child c;

    cout << endl
         << "Multi-Level Inheritance -->" << endl
         << endl;

    grandchild2 c1;

    cout << endl
         << "Multiple Inheritance -->" << endl
         << endl;

    grandchild c2;

    cout << endl;

    // c1.print1(); // Throws an ERROR (IT'S PRIVATE !!!)

    // c1.setAge(10); // ERROR --> IT'S PROTECTED
    // c1.getAge(); // ERROR --> IT'S PROTECTED
    return 0;
}
