// given an array of integers, return true if the array can be partitioned into two subsets with equal sum

#include <iostream>
using namespace std;

bool canPartition(int arr[], int n)
{
    int sum = 0;
    for (int i = 0; i < n; i++)
        sum += arr[i];

    // If sum is odd, cannot partition into two equal subsets
    if (sum % 2 != 0)
        return false;

    int target = sum / 2;

    // 2D DP approach - O(n * sum) space
    bool dp[n + 1][target + 1];

    // Initialize base cases
    for (int i = 0; i <= n; i++)
        dp[i][0] = true; // sum 0 is always possible (empty subset)
    for (int i = 1; i <= target; i++)
        dp[0][i] = false; // no elements, non-zero sum not possible

    // Fill the DP table
    for (int i = 1; i <= n; i++)
    {
        for (int j = 1; j <= target; j++)
        {
            if (arr[i - 1] <= j)
                // Either include current element or exclude it
                dp[i][j] = dp[i - 1][j - arr[i - 1]] || dp[i - 1][j];
            else
                // Cannot include current element (too large)
                dp[i][j] = dp[i - 1][j];
        }
    }
    return dp[n][target];
}

// Space-optimized version using 1D DP - O(sum) space
bool canPartitionOptimized(int arr[], int n)
{
    int sum = 0;
    for (int i = 0; i < n; i++)
        sum += arr[i];

    if (sum % 2 != 0)
        return false;

    int target = sum / 2;
    bool dp[target + 1];

    // Initialize DP array
    for (int i = 0; i <= target; i++)
        dp[i] = false;
    dp[0] = true; // sum 0 is always possible

    // Process each element
    for (int i = 0; i < n; i++)
    {
        // Traverse from right to left to avoid using updated values
        for (int j = target; j >= arr[i]; j--)
        {
            dp[j] = dp[j] || dp[j - arr[i]];
        }
    }

    return dp[target];
}

int main()
{
    // Test case 1: {1, 5, 11, 5} -> can be partitioned as {1, 5, 5} and {11}
    int arr1[] = {1, 5, 11, 5};
    int n1 = sizeof(arr1) / sizeof(arr1[0]);
    cout << "Test 1: {1, 5, 11, 5}" << endl;
    cout << "  2D DP: " << (canPartition(arr1, n1) ? "true" : "false") << endl;
    cout << "  1D DP: " << (canPartitionOptimized(arr1, n1) ? "true" : "false") << endl;

    // Test case 2: {1, 2, 3, 5} -> cannot be partitioned equally (sum = 11)
    int arr2[] = {1, 2, 3, 5};
    int n2 = sizeof(arr2) / sizeof(arr2[0]);
    cout << "\nTest 2: {1, 2, 3, 5}" << endl;
    cout << "  2D DP: " << (canPartition(arr2, n2) ? "true" : "false") << endl;
    cout << "  1D DP: " << (canPartitionOptimized(arr2, n2) ? "true" : "false") << endl;

    // Test case 3: {1, 1, 3, 1} -> can be partitioned as {3} and {1, 1, 1}
    int arr3[] = {1, 1, 3, 1};
    int n3 = sizeof(arr3) / sizeof(arr3[0]);
    cout << "\nTest 3: {1, 1, 3, 1}" << endl;
    cout << "  2D DP: " << (canPartition(arr3, n3) ? "true" : "false") << endl;
    cout << "  1D DP: " << (canPartitionOptimized(arr3, n3) ? "true" : "false") << endl;

    return 0;
}
