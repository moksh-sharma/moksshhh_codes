#include <iostream>
using namespace std;

int main()
{
    // Array input
    int n;
    cout << "Enter length of array : ";
    cin >> n;
    int arr[n];
    for (int i = 0; i < n; i++)
    {
        cout << "Enter element : " << i + 1 << ": ";
        cin >> arr[i];
    }
    cout << endl;
    // Printing original array
    cout << "Original Array : ";
    for (int i = 0; i < n; i++)
    {
        cout << arr[i] << " ";
    }
    cout << endl;
    // Array Bubble sort
    for (int i = 0; i < n; i++) // Loop for number of passes
    {
        for (int j = 0; j < n - i - 1; j++) // Loop for comparison in each pass
        {
            if (arr[j] > arr[j + 1]) // Comparing elements
            {
                swap(arr[j], arr[j + 1]); // Swapping elements
            }
        }
    }
    // Printing sorted array
    cout << "Sorted Array : ";
    for (int i = 0; i < n; i++)
    {
        cout << arr[i] << " ";
    }
    return 0;
}