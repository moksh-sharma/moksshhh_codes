#include <iostream>
#include <vector>
using namespace std;
int binarysearch(vector<int> input, int target)
{
    // define the search space
    int lo = 0;                // start of the search space
    int hi = input.size() - 1; // end of the search space
    while (lo <= hi)
    {
        // calc the mid point for the search spacez
        int mid = (lo + hi) / 2;
        if (input[mid] == target)
            return mid;
        else if (input[mid] < mid)
        {
            // discard the left of mid
            lo = mid + 1;
        }
        else
        {
            // discard the right of mid
            hi = mid - 1;
        }
    }
    return -1;
}

int main()
{
    vector<int> input{2, 4, 5, 7, 15, 24, 45, 50};
    int target = 4;
    cout << binarysearch(input, target);
    return 0;
}