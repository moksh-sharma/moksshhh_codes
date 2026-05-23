#include <iostream>
using namespace std;
int main()
{
    int a = 4, b = 5;
    cout << "Operators in C++ :" << endl;
    cout << "Following are the types of Operators in C++" << endl;
    // Arithmetic Operators
    cout << "The following are the Arithmetic Operators in C++" << endl;
    cout << "The value of a+b is : " << a + b << endl;
    cout << "The value of a-b is : " << a - b << endl;
    cout << "The value of a*b is : " << a * b << endl;
    cout << "The value of a/b is : " << a / b << endl;
    cout << "The value of a%b is : " << a % b << endl;
    cout << "The value of a++ is : " << a++ << endl;
    cout << "The value of a-- is : " << a-- << endl;
    cout << "The value of ++a is : " << ++a << endl;
    cout << "The value of --a is : " << --a << endl;
    // Comparison Operators
    cout << "The following are the Comparison Operators in C++" << endl;
    cout << "The value of a == b is : " << (a == b) << endl;
    cout << "The value of a != b is : " << (a != b) << endl;
    cout << "The value of a >= b is : " << (a >= b) << endl;
    cout << "The value of a <= b is : " << (a <= b) << endl;
    cout << "The value of a < b is : " << (a < b) << endl;
    cout << "The value of a > b is : " << (a > b) << endl;
    // Logical Operators
    cout << "The following are the logical Operators in C++" << endl;
    cout << "The value of this logical and operator ((a==b)&&(a<b)) is : " << ((a == b) && (a < b)) << endl;
    cout << "The value of this logical or operator ((a==b)||(a<b)) is : " << ((a == b) || (a < b)) << endl;
    cout << "The value of this logical not operator is (!(a==b)) is : " << (!(a == b)) << endl;

    // Assignment Operators
    cout << "The following are the Assignment Operators in C++" << endl;
    cout << "The value of a+=1 (a=a+1) is : " << a + 1 << endl;
    cout << "The value of a-=1 (a=a-1) is : " << a - 1 << endl;
    cout << "The value of a/=1 (a=a/1) is : " << a / 1 << endl;
    cout << "The value of a%=1 (a=a%1) is : " << a % 1 << endl;
    return 0;
}