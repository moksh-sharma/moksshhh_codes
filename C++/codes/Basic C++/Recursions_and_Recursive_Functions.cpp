#include <iostream>
using namespace std;

void printarr(int arr[], int n)
{
    for (int i = 0; i < n; i++)
    {
        cout << arr[i] << " ";
    }
    cout << endl;
}

int fact(int n)
{
    if (n == 1)
    {
        return 1;
    }
    if (n == 0)
    {
        return 1;
    }
    return n * fact(n - 1);
}

int arrsum(int arr[], int n)
{
    if (n == 0)
    {
        return 0;
    }
    if (n == 1)
    {
        return arr[0];
    }
    return arr[0] + arrsum(arr + 1, n - 1);
}

int power(int n, int p)
{
    if (p == 1)
    {
        return n;
    }
    return n * power(n, p - 1);
}

bool linearsearch(int arr[], int n, int target)
{
    if (n == 0)
    {
        return false;
    }
    if (arr[0] == target)
    {
        return true;
    }
    return linearsearch(arr + 1, n - 1, target);
}

bool binarysearch(int arr[], int s, int e, int target)
{
    int mid = s + (e - s) / 2;

    if (s > e)
    {
        return false;
    }
    if (arr[mid] == target)
    {
        return true;
    }
    if (arr[mid] < target)
    {
        return binarysearch(arr, mid + 1, e, target);
    }
    else
    {
        return binarysearch(arr, s, mid + 1, target);
    }
}
void reverse(string &name, int i, int j)
{
    if (i > j)
    {
        return;
    }
    swap(name[i], name[j]);
    i++;
    j--;
    reverse(name, i, j);
}

bool palindrome(string str, int i, int j)
{
    if (i > j)
    {
        return true;
    }
    if (str[i] != str[j])
    {
        return false;
    }
    return palindrome(str, i + 1, j - 1);
}

void bubblesort(int *arr, int n)
{
    if (n == 0 || n == 1)
    {
        return;
    }
    for (int i = 0; i < n - 1; i++)
    {
        if (arr[i] > arr[i + 1])
        {
            swap(arr[i], arr[i + 1]);
        }
    }
    bubblesort(arr, n - 1);
}

int main()
{
    cout << "Factorial: " << fact(5) << endl;
    cout << "Power function: " << power(2, 10) << endl;
    int arr[5] = {5, 4, 3, 2, 1};
    cout << "The sum of the array is: " << arrsum(arr, 5) << endl;
    if (linearsearch(arr, 5, 3))
    {
        cout << "Linear: Found" << endl;
    }
    else
    {
        cout << "Linear: Not Found" << endl;
    }
    if (linearsearch(arr, 5, 9))
    {
        cout << "Linear: Found" << endl;
    }
    else
    {
        cout << "Linear: Not Found" << endl;
    }
    if (binarysearch(arr, 0, 4, 3))
    {
        cout << "Binary: Found" << endl;
    }
    else
    {
        cout << "Binary: Not Found" << endl;
    }
    if (binarysearch(arr, 0, 4, 9))
    {
        cout << "Binary: Found" << endl;
    }
    else
    {
        cout << "Binary: Not Found" << endl;
    }
    string name = "moksh";
    cout << "Original name: " << name << endl;
    reverse(name, 0, name.length() - 1);
    cout << "Reversed name: " << name << endl;

    string palin = "abba";
    if (palindrome(palin, 0, palin.length() - 1))
    {
        cout << "The string " << palin << " is a palindorme." << endl;
    }
    else
    {
        cout << "The string " << palin << " is not a palindrome." << endl;
    }
    if (palindrome(name, 0, name.length() - 1))
    {
        cout << "The string " << name << " is a palindorme." << endl;
    }
    else
    {
        cout << "The string " << name << " is not a palindrome." << endl;
    }

    cout << "Original Array: ";
    printarr(arr, 5);
    bubblesort(arr, 5);

    cout << "Bubble Sorted Array: ";
    printarr(arr, 5);

    return 0;
}