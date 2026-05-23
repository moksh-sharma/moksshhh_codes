// Selection Sort in cpp

#include <iostream>
using namespace std;

void selectionSort(int arr[], int n)
{
    for (int i = 0; i < n - 1; i++) // n-1, because last element will be automatically sorted
    {
        int minIndex = i;               // Assume the current element is the minimum
        for (int j = i + 1; j < n; j++) // Find the minimum element in the unsorted array
        {
            if (arr[j] < arr[minIndex]) // Compare the current element with the minimum element
            {
                minIndex = j; // Update the minimum element
            }
        }
        swap(arr[i], arr[minIndex]); // Swap the minimum element with the current element
    }
}

int main()
{
    int arr[] = {5, 4, 3, 1, 2};
    selectionSort(arr, 5);
    for (int i = 0; i < 5; i++)
    {
        cout << arr[i] << " ";
    }
    return 0;
}