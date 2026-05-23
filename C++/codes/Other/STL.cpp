#include <iostream>
// STL -->
#include <array>
#include <vector>
#include <deque>
#include <list>
#include <stack>
#include <queue>
#include <set>
#include <map>
#include <algorithm>
using namespace std;

int main()
{

    // ARRAY --> Arrays are fixed size and can't be changed.
    cout << endl
         << "ARRAY -->" << endl;
    int basic[3] = {1, 2, 3}; // Normal Array w/o STL.
    // Initialization
    array<int, 4> a = {1, 2, 3, 4};
    // Size
    int size = a.size();
    // Printing an Array
    cout << "Printing Array : ";
    for (int i = 0; i < size; i++)
    {
        cout << a[i] << " ";
    }
    cout << endl;
    cout << "Element at 2nd index : " << a.at(2) << endl;
    cout << "IsEmpty or not : " << a.empty() << endl;
    cout << "Element at front : " << a.front() << endl;
    cout << "Element at last : " << a.back() << endl;

    // VECTOR --> Vectors are dynamic arrays with the ability to resize itself automatically when an element is inserted or deleted. It allows random access to elements. It provides dynamic sizes, ease of insertion and deletion.
    cout << endl
         << "VECTOR -->" << endl;
    // Initialization
    vector<int> v;
    vector<int> v2(5, 1); // intialized a vector of size 5 with all elements 1
    cout
        << "Printing v2 : ";
    for (int i = 0; i < v2.size(); i++)
    {
        cout << v2[i] << " ";
    }

    // Capacity and Size
    cout << endl
         << "Capacity : " << v.capacity() << endl;
    v.push_back(1);
    cout << "Capacity : " << v.capacity() << endl;
    v.push_back(2);
    cout << "Capacity : " << v.capacity() << endl;
    v.push_back(3);
    v.push_back(4);
    v.push_back(5);
    v.push_back(6);
    v.push_back(7);
    cout << "Capacity : " << v.capacity() << endl;
    cout << "Size : " << v.size() << endl;

    // Printing
    cout << "Element at 2nd index : " << v.at(2) << endl;
    cout << "Element at front : " << v.front() << endl;
    cout << "Element at last : " << v.back() << endl;
    cout << "Printing Vector before pop : ";
    for (int i = 0; i < v.size(); i++)
    {
        cout << v[i] << " ";
    }

    v.pop_back(); // removes the last element

    cout << endl
         << "Printing Vector after pop : ";
    for (int i = 0; i < v.size(); i++)
    {
        cout << v[i] << " ";
    }

    cout << endl
         << "Size before clear : " << v.size() << endl;
    v.clear();
    cout << "Size after clear : " << v.size() << endl;

    // DEQUE --> Deque is a dynamic array whose size can be changed at both ends. It allows for fast insertion and deletion at both ends. It provides index-based access like arrays, but unlike arrays, it is not restricted to a fixed number of elements.
    cout << endl
         << "DEQUE -->" << endl;
    // Initialization
    deque<int> d;

    // Insertion
    d.push_back(1);  // inserts element at back
    d.push_front(2); // inserts element at front
    d.push_back(3);
    d.push_front(4);
    d.push_back(5);
    d.push_front(6);
    d.push_back(7);
    d.push_front(8);

    // Printing
    cout << "IsEmpty or not : " << d.empty() << endl;
    cout << "Element at 1st index : " << d.at(1) << endl;
    cout << "Front : " << d.front() << endl;
    cout << "Back : " << d.back() << endl;
    cout << "Printing Deque : ";
    for (int i : d)
    {
        cout << i << " ";
    }
    cout << endl;

    d.pop_front(); // removes element from front
    cout << "pop_front : ";
    for (int i : d)
    {
        cout << i << " ";
    }
    cout << endl;

    d.pop_back(); // removes element from back
    cout << "pop_back : ";
    for (int i : d)
    {
        cout << i << " ";
    }
    cout << endl;

    // erase
    d.erase(d.begin(), d.begin() + 3);
    cout << "After erase : ";
    for (int i : d)
    {
        cout << i << " ";
    }
    cout << endl;

    // LIST --> Lists are sequence containers that allow non-contiguous memory allocation. As compared to vector, list has slow traversal, but once a position has been found, insertion and deletion are quick.
    cout << endl
         << "LIST -->" << endl;

    // Initialization
    list<int> l;

    // Insertion
    l.push_back(1);  // inserts element at back
    l.push_front(2); // inserts element at front
    l.push_back(3);
    l.push_front(4);
    l.push_back(5);
    l.push_front(6);
    l.push_back(7);
    l.push_front(8);

    // Printing
    cout << "IsEmpty or not : " << l.empty() << endl;
    cout << "Front : " << l.front() << endl;
    cout << "Back : " << l.back() << endl;
    cout << "Printing List : ";
    for (int i : l)
    {
        cout << i << " ";
    }
    cout << endl;

    l.pop_front(); // removes element from front
    cout << "pop_front : ";
    for (int i : l)
    {
        cout << i << " ";
    }
    cout << endl;

    l.pop_back(); // removes element from back
    cout << "pop_back : ";
    for (int i : l)
    {
        cout << i << " ";
    }
    cout << endl;

    // erase
    l.erase(l.begin());
    cout << "After erase : ";
    for (int i : l)
    {
        cout << i << " ";
    }
    cout << endl;

    // STACK --> Stacks are a type of container adaptors with LIFO(Last In First Out) type of working, where a new element is added at one end and an element is removed from that end only.
    cout << endl
         << "STACK -->" << endl;

    // Initialization
    stack<string> st;
    st.push("Moksh");
    st.push("Sharma");
    st.push("MusicalYT");

    // Printing
    cout << "Top Element : " << st.top() << endl;

    // pop
    st.pop();
    cout << "Top Element after pop : " << st.top() << endl;

    // size
    cout << "Size of stack : " << st.size() << endl;

    // empty
    cout << "IsEmpty or not : " << st.empty() << endl;

    // QUEUE --> Queues are a type of container adaptors which operate in a first in first out (FIFO) type of arrangement. Elements are inserted at the back (end) and are deleted from the front.
    cout << endl
         << "QUEUE -->" << endl;

    // Initialization
    queue<string> q;

    // Insertion
    q.push("Moksh");
    q.push("Sharma");
    q.push("MusicalYT");

    // Printing
    cout << "First Element : " << q.front() << endl;

    // pop
    q.pop();
    cout << "First Element : " << q.front() << endl;

    // Size
    cout << "Size : " << q.size() << endl;

    // SET -->
    cout << endl
         << "SET -->" << endl;

    // Initialization
    set<int> s;
    // Insertion
    s.insert(5);
    s.insert(5);
    s.insert(5);
    s.insert(1);
    s.insert(6);
    s.insert(6);
    s.insert(0);
    s.insert(0);
    s.insert(0);

    // Printing
    cout << "Printing Set : ";
    for (auto i : s)
    {
        cout << i << " ";
    }
    cout << endl;

    // erase
    s.erase(s.begin());
    cout
        << "Printing Set after erase : ";
    for (auto i : s)
    {
        cout << i << " ";
    }

    // Count (Is present or not)
    cout << "5 present or not : " << s.count(5) << endl;

    // find (returns iterator)
    auto it1 = s.find(6);
    cout << "Element at 6 : " << *it1 << endl;

    // MAP --> Maps are associative containers that store elements in a mapped fashion. Each element has a key value and a mapped value. No two mapped values can have same key values.
    cout << endl
         << "MAP -->" << endl;

    // Initialization
    map<int, string> m;

    // Insertion
    m[1] = "Moksh";
    m[13] = "MusicalYT";
    m[2] = "Sharma";

    m.insert({5, "Bheem"});

    // printing
    cout << "Printing Map : ";
    for (auto i : m)
    {
        cout << i.first << " " << i.second << " ";
    }
    cout << endl;

    // count
    cout << "13 present or not : " << m.count(13) << endl;

    // erase
    m.erase(13);
    cout << "Printing Map after erase : ";
    for (auto i : m)
    {
        cout << i.first << " " << i.second << " ";
    }
    cout << endl;

    // find
    auto it = m.find(2);
    cout << "Element at 2 : " << it->second << endl;

    // ALGORITHM --> Algorithms are a set of instructions or rules designed to solve a particular problem. In C++, algorithms are a collection of functions that perform complex operations on iterators and containers.
    cout << endl
         << "ALGORITHM -->" << endl;

    // Binary Search
    cout << "Finding 6 in vector : " << binary_search(v.begin(), v.end(), 6) << endl;

    // Lower Bound
    cout << "Lower Bound of 5 in vector : " << lower_bound(v.begin(), v.end(), 5) - v.begin() << endl;

    // Upper Bound
    cout << "Upper Bound of 5 in vector : " << upper_bound(v.begin(), v.end(), 5) - v.begin() << endl;

    // max, min, swap
    int x = 5, y = 10;
    cout << "Max : " << max(x, y) << endl;
    cout << "Min : " << min(x, y) << endl;
    swap(x, y);
    cout << "Swapped x : " << x << " y : " << y << endl;

    // reverse
    string str = "Moksh";
    cout << "Original String : " << str << endl;
    reverse(str.begin(), str.end());
    cout << "Reversed String : " << str << endl;

    // rotate
    vector<int> v3 = {5, 3, 2, 1, 4};
    cout << "Original Vector : ";
    for (int i : v3)
    {
        cout << i << " ";
    }
    cout << endl;
    rotate(v3.begin(), v3.begin() + 1, v3.end());
    cout << "Rotated Vector : ";
    for (int i : v3)
    {
        cout << i << " ";
    }
    cout << endl;

    // sort
    cout << "Original Vector : ";
    for (int i : v3)
    {
        cout << i << " ";
    }
    cout << endl;
    sort(v3.begin(), v3.end());
    cout << "Sorted Vector : ";
    for (int i : v3)
    {
        cout << i << " ";
    }

    return 0;
}