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
        this->l = x;
        this->b = y;
    }
    rectangle(rectangle &r) // Copy Constructor --> object passed
    {
        this->l = r.l;
        this->b = r.b;
    }
};
int main()
{
    rectangle r1;
    cout << r1.l << " " << r1.b << endl;

    rectangle r2(10, 5);
    cout << r2.l << " " << r2.b << endl;

    rectangle r3(r2);
    cout << r3.l << " " << r3.b << endl;

    return 0;
}