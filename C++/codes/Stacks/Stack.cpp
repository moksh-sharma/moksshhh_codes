// Stack in C++ -->
#include <iostream>
using namespace std;

class Stack
{
    // Structure of stack
public:
    int *arr; // array to store elements
    int top;
    int size;

    // Constructor
    Stack(int size)
    {
        this->size = size;
        arr = new int[size];
        top = -1;
    }

    // Push function
    void push(int element)
    {
        if (size - top > 1) // (size - top = remaining space in stack)
        {
            top++;
            arr[top] = element;
        }
        else
        {
            cout << "Stack Overflow" << endl;
        }
    }

    // Pop function
    void pop()
    {
        if (top >= 0)
        {
            top--;
        }
        else
        {
            cout << "Stack Underflow" << endl;
        }
    }

    // Peek function
    int peek()
    {
        if (top >= 0)
        {

            return arr[top];
        }
        else
        {
            cout << "Stack is Empty" << endl;
            return -1;
        }
    }

    // isEmpty function

    void isEmpty()
    {
        if (top == -1)
        {
            cout << "Stack is Empty" << endl;
        }
        else
        {
            cout << "Stack is not Empty" << endl;
        }
    }

    void print()
    {
        cout << "Stack : ";
        for (int i = 0; i <= top; i++)
        {
            cout << arr[i] << " ";
        }
        cout << endl;
    }
};

int main()
{
    // Creating object of stack
    Stack *s = new Stack(5);

    // Pushing elements
    s->push(1);
    s->push(2);
    s->push(3);
    s->push(4);
    s->push(5);

    // Printing elements
    s->print();

    // Printing top element
    cout << "Top Element : " << s->peek() << endl;

    // Poping element
    s->pop();
    cout << "Top Element after pop : " << s->peek() << endl;

    s->print();

    // Checking if stack is empty
    s->isEmpty();

    return 0;
}