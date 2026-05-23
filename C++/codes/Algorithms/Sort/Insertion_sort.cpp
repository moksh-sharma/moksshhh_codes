// Insertiion Sort in c++

#include <iostream>
using namespace std;

int main()
{

    int n;
    cout << "Enter the size of array : ";
    cin >> n;
    int arr[n];
    cout << "Enter the elements of array : ";
    for (int i = 0; i < n; i++)
    {
        cin >> arr[i];
    }
    cout << "Original Array : ";
    for (int i = 0; i < n; i++)
    {
        cout << arr[i] << " ";
    }
    cout << endl;
    // Insertion Sort
    for (int i = 1; i < n; i++) // Start from 1 as we consider 0th element as sorted
    {
        int current = arr[i];              // Element to be compared with the sorted array on the left side
        int j = i - 1;                     // Last element of the sorted array
        while (arr[j] > current && j >= 0) // Compare the current element with the sorted array and shift the elements to the right
        {
            arr[j + 1] = arr[j]; // Shift the elements to the right to make space for the current element
            j--;                 // Move to the left in the sorted array
        }
        arr[j + 1] = current; // Insert the current element in the correct position
    }
    cout << "Sorted Array : ";
    for (int i = 0; i < n; i++)
    {
        cout << arr[i] << " ";
    }
    cout << endl;
    return 0;
}