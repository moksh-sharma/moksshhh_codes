// VECTORS IN C++

#include <iostream>
#include <vector>
using namespace std;

int main()
{
    vector<int> v;
    cout << "Size : " << v.size() << endl;
    cout << "Capacity : " << v.capacity() << endl;

    v.push_back(1);
    cout << "Size : " << v.size() << endl;
    cout << "capacity : " << v.capacity() << endl;

    v.push_back(2);
    cout << "Size : " << v.size() << endl;
    cout << "Capacity : " << v.capacity() << endl;

    v.push_back(3);
    cout << "Size : " << v.size() << endl;
    cout << "Capacity : " << v.capacity() << endl;

    v.resize(5);
    cout << "Size : " << v.size() << endl;
    cout << "Capacity : " << v.capacity() << endl;

    v.resize(10);
    cout << "Size : " << v.size() << endl;
    cout << "Capacity : " << v.capacity() << endl;

    v.pop_back();
    v.pop_back();
    cout << "Size : " << v.size() << endl;
    cout << "Capacity : " << v.capacity() << endl;

    vector<int> v1;
    // for loop value intake
    for (int i = 0; i < 5; i++)
    {
        int elements;
        cin >> elements;
        v1.push_back(elements);
    }
    // for loop value display
    for (int i = 0; i < v1.size(); i++)
    {
        cout << v1[i] << " ";
    }

    // while loop
    int idx = 0;
    while (idx < v1.size())
    {
        cout << v1[idx++] << " ";
    }
    return 0;
}
