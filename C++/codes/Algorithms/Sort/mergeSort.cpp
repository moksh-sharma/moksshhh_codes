#include <iostream>
using namespace std;

void merge(int *arr, int s, int e)
{ // merge 2 sorted arrays

    int mid = (s + e) / 2; // mid point of array

    int len1 = mid - s + 1; // length of first array
    int len2 = e - mid;     // length of second array

    int *first = new int[len1];  // dynamic memory allocation
    int *second = new int[len2]; // dynamic memory allocation

    // copy values
    int mainArrayIndex = s; // main array index
    for (int i = 0; i < len1; i++)
    {                                     // copy values in first array
        first[i] = arr[mainArrayIndex++]; // copy values
    }

    mainArrayIndex = mid + 1; // main array index
    for (int i = 0; i < len2; i++)
    {                                      // copy values in second array
        second[i] = arr[mainArrayIndex++]; // copy values
    }

    // merge 2 sorted arrays
    int index1 = 0;     // index of first array
    int index2 = 0;     // index of second array
    mainArrayIndex = s; // main array index

    while (index1 < len1 && index2 < len2)
    { // merge 2 sorted arrays
        if (first[index1] < second[index2])
        {                                            // if first array element is smaller
            arr[mainArrayIndex++] = first[index1++]; // copy element in main array
        }
        else
        {                                             // if second array element is smaller
            arr[mainArrayIndex++] = second[index2++]; // copy element in main array
        }
    }

    while (index1 < len1)
    {                                            // copy remaining elements of first array
        arr[mainArrayIndex++] = first[index1++]; // copy element in main array
    }

    while (index2 < len2)
    {                                             // copy remaining elements of second array
        arr[mainArrayIndex++] = second[index2++]; // copy element in main array
    }

    delete[] first;  // delete memory
    delete[] second; // delete memory
}

void mergeSort(int *arr, int s, int e)
{ // merge sort

    // base case
    if (s >= e)
    {           // if array is empty or have only 1 element
        return; // return
    }

    int mid = (s + e) / 2; // mid point of array

    // left part sort karna h
    mergeSort(arr, s, mid); // recursive call

    // right part sort karna h
    mergeSort(arr, mid + 1, e); // recursive call

    // merge
    merge(arr, s, e); // merge 2 sorted arrays
}

int main()
{

    int arr[15] = {3, 7, 0, 1, 5, 8, 3, 2, 34, 66, 87, 23, 12, 12, 12};
    int n = 15;

    mergeSort(arr, 0, n - 1);

    for (int i = 0; i < n; i++)
    {
        cout << arr[i] << " ";
    }
    cout << endl;

    return 0;
}