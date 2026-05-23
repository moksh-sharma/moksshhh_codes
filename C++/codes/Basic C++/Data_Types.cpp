#include <iostream>

using namespace std;

int c = 45;

int main()
{

    // *************Built-in Data Types****************
    int a, b, c;
    cout << "Enter the value of a:" << endl;
    cin >> a;
    cout << "Enter the value of b:" << endl;
    cin >> b;
    c = a + b;
    cout << "The sum is " << c << endl;
    cout << "The global c is " << ::c;

    // ************* Float, double and long double Literals****************
    float d = 34.4F;
    long double e = 34.4L;
    cout << "The size of 34.4 is " << sizeof(34.4) << endl;
    cout << "The size of 34.4f is " << sizeof(34.4f) << endl;
    cout << "The size of 34.4F is " << sizeof(34.4F) << endl;
    cout << "The size of 34.4l is " << sizeof(34.4l) << endl;
    cout << "The size of 34.4L is " << sizeof(34.4L) << endl;
    cout << "The value of d is " << d << endl
         << "The value of e is " << e;

    // *************Reference Variables****************
    // Rohan Das----> Monty -----> Rohu ------> Dangerous Coder
    float x = 455;
    float &y = x;
    cout << x << endl;
    cout << y << endl;

    // *************Typecasting****************
    int g = 45;
    float h = 45.46;
    cout << "The value of g is " << (float)g << endl;
    cout << "The value of g is " << float(g) << endl;

    cout << "The value of h is " << (int)h << endl;
    cout << "The value of h is " << int(h) << endl;
    int v = int(h);

    cout << "The expression is " << g + h << endl;
    cout << "The expression is " << g + int(h) << endl;
    cout << "The expression is " << g + (int)h << endl;

    return 0;
}