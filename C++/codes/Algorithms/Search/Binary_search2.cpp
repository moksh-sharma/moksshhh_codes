// Binary Search using Recursions
#include <iostream>
using namespace std;

void print(int arr[], int s, int e)
{
    for (int i = s; i <= e; i++)
    {
        cout << arr[i] << " ";
    }
    cout << endl;
}

bool binarySearch(int *arr, int s, int e, int key)

{
    print(arr, s, e);
    int mid = s + (e - s) / 2;
    cout << "The value of arr[mid] is : " << arr[mid] << endl;
    if (s > e)
    {
        return false;
    }
    // element found
    if (arr[mid] == key)
    {
        return true;
    }
    if (arr[mid] < key)
    {
        return binarySearch(arr, mid + 1, e, key);
    }
    else
    {
        return binarySearch(arr, s, mid + 1, key);
    }
}

int main()
{
    int arr[6] = {2, 4, 6, 10, 14, 16};
    int size = 6;
    int key = 18;
    cout << "Present or not : " << binarySearch(arr, 0, 5, 18);
    return 0;
}