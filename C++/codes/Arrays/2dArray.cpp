#include <iostream>
using namespace std;

bool findelement(int arr[][3], int row, int col, int target)
{
    bool found = 0;
    for (int i = 0; i < row; i++)
    {
        for (int j = 0; j < col; j++)
        {
            if (arr[i][j] == target)
            {
                found = 1;
            }
        }
    }
    return found;
}

int main()
{
    // declaring 2d array
    int arr1[3][3];
    int arr2[3][3] = {{1, 11, 111}, {2, 22, 222}, {3, 33, 333}};

    // taking inputs of 2d array
    cout << "Enter elements of the array1: " << endl;
    for (int i = 0; i < 3; i++)
    {
        for (int j = 0; j < 3; j++)
        {
            cin >> arr1[i][j];
        }
    }

    // printing 2d array
    cout << "Elements of the array1: " << endl;
    for (int i = 0; i < 3; i++)
    {
        for (int j = 0; j < 3; j++)
        {
            cout << arr1[i][j] << " ";
        }
        cout << endl;
    }
    cout << endl;
    cout << "Elements of the array2: " << endl;
    for (int i = 0; i < 3; i++)
    {
        for (int j = 0; j < 3; j++)
        {
            cout << arr2[i][j] << " ";
        }
        cout << endl;
    }
    // searching for element in 2d array
    int target;
    cout << endl
         << "Enter element to search in array1: ";
    cin >> target;
    if (findelement(arr1, 3, 3, target))
    {
        cout << "FOUND" << endl;
    }
    else
    {
        cout << "NOT FOUND" << endl;
    }

    // print row-wise sum

    for (int i = 0; i < 3; i++)
    {
        int rsum = 0;
        for (int j = 0; j < 3; j++)
        {
            rsum += arr1[i][j];
        }
        cout << "Sum of Row " << i + 1 << " is: " << rsum << endl;
    }
    cout << endl;

    // print largest row sum
    int maxrsum = 0;
    int index;
    for (int i = 0; i < 3; i++)
    {
        int rsum = 0;
        for (int j = 0; j < 3; j++)
        {
            rsum += arr1[i][j];
        }
        if (maxrsum < rsum)
        {
            maxrsum = rsum;
            index = i;
        }
    }
    cout << "Maximum Row Sum is " << maxrsum << " of Row " << index + 1 << endl;
    return 0;
}