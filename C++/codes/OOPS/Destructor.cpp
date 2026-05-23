#include <iostream>
using namespace std;
class rectangle
{
public:
    int l;
    int b;
    rectangle() // Default Constructor --> no arguments passed
    {
        l = 0;
        b = 0;
    }
    rectangle(int x, int y) // Parameterized Constructor --> arguments passed
    {
        l = x;
        b = y;
    }
    rectangle(rectangle &r) // Copy Constructor --> object passed
    {
        l = r.l;
        b = r.b;
    }

    // Destructors -->
    ~rectangle()
    {
        cout << "Destructor called" << endl;
    }
};
int main()
{
    // DYNAMIC
    rectangle *r1 = new rectangle();
    cout << r1->l << " " << r1->b << endl;
    delete r1;

    // STATIC
    rectangle r2(10, 5);
    cout << r2.l << " " << r2.b << endl;

    rectangle r3(r2);
    cout << r3.l << " " << r3.b << endl;

    return 0;
}