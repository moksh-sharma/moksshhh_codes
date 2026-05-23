#include <iostream>
using namespace std;

// Understanding time and space complexity is crucial for analyzing and optimizing algorithms. Here's an overview of these concepts, especially in the context of C++ programming:

// Time Complexity --> The amount of time an algorithm takes to complete as a function of the length of the input.

// Common Time Complexities --> O(1), O(log n), O(n), O(n log n), O(n^2), O(2^n), O(n!)

// 1 --> O(1) - Constant Time: The execution time does not depend on the input size.
int getFirstElement(int arr[], int n)
{
    return arr[0];
}

// 2 --> O(log n) - Logarithmic Time: The execution time grows logarithmically with the input size.
int binarySearch(int arr[], int left, int right, int x)
{
    while (left <= right)
    {
        int mid = left + (right - left) / 2;
        if (arr[mid] == x)
            return mid;
        if (arr[mid] < x)
            left = mid + 1;
        else
            right = mid - 1;
    }
    return -1;
}

// 3 --> O(n) - Linear Time: The execution time grows linearly with the input size.
int sumArray(int arr[], int n)
{
    int sum = 0;
    for (int i = 0; i < n; i++)
    {
        sum += arr[i];
    }
    return sum;
}

// 4 --> O(n log n) - Linearithmic Time: The execution time grows linearly with an additional logarithmic factor.
void mergeSort(int arr[], int l, int r)
{
    if (l < r)
    {
        int m = l + (r - l) / 2;
        mergeSort(arr, l, m);
        mergeSort(arr, m + 1, r);
        merge(arr, l, m, r);
    }
}

// 5 --> O(n^2) - Quadratic Time: The execution time grows quadratically with the input size.
void bubbleSort(int arr[], int n)
{
    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < n - i - 1; j++)
            if (arr[j] > arr[j + 1])
                swap(&arr[j], &arr[j + 1]);
}

// 6 --> O(2^n) - Exponential Time: The execution time doubles with each additional element in the input.
int fibonacci(int n)
{
    if (n <= 1)
        return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}

// 7 --> O(n!) - Factorial Time: The execution time grows factorially with the input size.
void permute(string a, int l, int r)
{
    if (l == r)
        cout << a << endl;
    else
    {
        for (int i = l; i <= r; i++)
        {
            swap(a[l], a[i]);
            permute(a, l + 1, r);
            swap(a[l], a[i]);
        }
    }
}

// Space Complexity --> The amount of memory space an algorithm uses as a function of the input size.

// Common Space Complexities --> O(1), O(log n), O(n), O(n log n), O(n^2), O(2^n), O(n!)

// 1 --> O(1) - Constant Space: The space used by the algorithm does not depend on the input size.
int sum(int n)
{
    return n * (n + 1) / 2;
}

// 2 --> O(log n) - Logarithmic Space: The space used by the algorithm grows logarithmically with the input size.
int binarySearch(int arr[], int left, int right, int x)
{
    while (left <= right)
    {
        int mid = left + (right - left) / 2;
        if (arr[mid] == x)
            return mid;
        if (arr[mid] < x)
            left = mid + 1;
        else
            right = mid - 1;
    }
    return -1;
}

// 3 --> O(n) - Linear Space: The space used by the algorithm grows linearly with the input size.
int sumArray(int arr[], int n)
{
    int sum = 0;
    for (int i = 0; i < n; i++)
    {
        sum += arr[i];
    }
    return sum;
}

// 4 --> O(n log n) - Linearithmic Space: The space used by the algorithm grows linearly with an additional logarithmic factor.
void mergeSort(int arr[], int l, int r)
{
    if (l < r)
    {
        int m = l + (r - l) / 2;
        mergeSort(arr, l, m);
        mergeSort(arr, m + 1, r);
        merge(arr, l, m, r);
    }
}

// 5 --> O(n^2) - Quadratic Space: The space used by the algorithm grows quadratically with the input size.
void bubbleSort(int arr[], int n)
{
    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < n - i - 1; j++)
            if (arr[j] > arr[j + 1])
                swap(&arr[j], &arr[j + 1]);
}

// 6 --> O(2^n) - Exponential Space: The space used by the algorithm doubles with each additional element in the input.
int fibonacci(int n)
{
    if (n <= 1)
        return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}

// 7 --> O(n!) - Factorial Space: The space used by the algorithm grows factorially with the input size.
void permute(string a, int l, int r)
{
    if (l == r)
        cout << a << endl;
    else
    {
        for (int i = l; i <= r; i++)
        {
            swap(a[l], a[i]);
            permute(a, l + 1, r);
            swap(a[l], a[i]);
        }
    }
}