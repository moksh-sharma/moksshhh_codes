// ABSTRACTION IN C++

/*
Abstract classes in C++ are classes that cannot be instantiated on their own and are meant to be inherited by other classes. They serve as a blueprint for derived classes and contain at least one pure virtual function. A pure virtual function is a function that has no implementation in the base class and is declared by assigning 0 to it.
*/

#include <iostream>
using namespace std;

// Abstract base class
class Animal
{
public:
    // Pure virtual function
    virtual void makeSound() = 0;

    void sleep()
    {
        cout << "Sleeping" << std::endl;
    }
};

class Dog : public Animal
{
public:
    void makeSound() override
    {
        cout << "Woof!" << std::endl;
    }
};

class Cat : public Animal
{
public:
    void makeSound() override
    {
        cout << "Meow!" << std::endl;
    }
};

int main()
{
    // Animal animal; // This will produce a compile-time error
    Dog dog;
    Cat cat;

    dog.makeSound(); // Output: Woof!
    dog.sleep();     // Output: Sleeping

    cat.makeSound(); // Output: Meow!
    cat.sleep();     // Output: Sleeping

    Animal *animalPtr = &dog;
    animalPtr->makeSound(); // Output: Woof!

    animalPtr = &cat;
    animalPtr->makeSound(); // Output: Meow!

    return 0;
}
