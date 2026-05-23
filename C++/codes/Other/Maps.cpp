#include <iostream>
#include <map>
#include <unordered_map>
using namespace std;

int main()
{
    // map is a key value pair

    // creating a map --->
    map<int, string> m;

    // inserting values --->

    // 1
    m[1] = "abc";

    // 2
    pair<int, string> p = make_pair(2, "def");
    m.insert(p);

    // 3
    m.insert(make_pair(3, "ghi"));

    // 4
    m.insert({4, "jkl"});

    // 5
    pair<int, string> p1(5, "mno");
    m.insert(p1);

    m[1] = "xyz"; // this will overwrite the previous value of key 1

    // printing the map --->
    cout << "Printing the map: " << endl;
    cout << m[1] << endl;
    cout << m[2] << endl;
    cout << m[3] << endl;
    cout << m[4] << endl;
    cout << m[5] << endl;

    // searching in the map --->

    cout << m[100] << endl;     // this will insert the key in the map with value as default value of the data type of the value
    cout << m.at(1) << endl;    // this will give the value of the key 1
    cout << m.count(1) << endl; // this will return 1 if the key is present in the map else 0
    // cout << m.at(100) << endl;        // this will give the value of the key 100

    cout << m.size() << endl; // this will give the size of the map

    // deleting from the map --->
    m.erase(1); // this will erase the key 1 from the map
    cout << m.size() << endl;

    // iterating over the map --->

    // while loop --->
    map<int, string>::iterator it = m.begin();
    while (it != m.end())
    {
        cout << it->first << " " << it->second << endl;
        it++;
    }

    // for loop --->
    for (auto it = m.begin(); it != m.end(); it++)
    {
        cout << it->first << " " << it->second << endl;
    }
    return 0;
}