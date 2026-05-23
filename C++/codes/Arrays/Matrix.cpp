#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

void printMatrix(vector<vector<int>> matrix, int rows, int columns)
{
    for (int i = 0; i < rows; i++)
    {
        for (int j = 0; j < columns; j++)
        {
            cout << matrix[i][j] << " ";
        }
        cout << endl;
    }
}

int main()
{
    int rows, columns;
    cout << "Enter the number of rows : ";
    cin >> rows;
    cout << "Enter the number of columns : ";
    cin >> columns;

    // Declare matrices using vectors
    vector<vector<int>> original_matrix(rows, vector<int>(columns));
    vector<vector<int>> sorted_matrix(rows, vector<int>(columns));
    vector<vector<int>> product_matrix(rows, vector<int>(columns));
    vector<vector<int>> adduct_matrix(rows);
    vector<int> high_value;

    // Input the matrix
    for (int i = 0; i < rows; i++)
    {
        for (int j = 0; j < columns; j++)
        {
            cout << "Enter element (" << i + 1 << "," << j + 1 << ") : ";
            cin >> original_matrix[i][j];
            sorted_matrix[i][j] = original_matrix[i][j]; // Copy for sorting
        }
    }

    // Sort each row of the sorted matrix using std::sort
    for (int i = 0; i < rows; i++)
    {
        sort(sorted_matrix[i].begin(), sorted_matrix[i].end());
    }

    // Print the original and sorted matrices
    cout << endl
         << "The Original Matrix is:\n";
    printMatrix(original_matrix, rows, columns);

    cout
        << "The Sorted Matrix is:\n";
    printMatrix(sorted_matrix, rows, columns);

    // Add the original and sorted matrices
    for (int i = 0; i < rows; i++)
    {
        for (int j = 0; j < columns; j++)
        {
            adduct_matrix[i].push_back(original_matrix[i][j] + sorted_matrix[i][j]);
        }
    }

    // Print the adduct matrix
    cout << "The Adduct Matrix is:\n";
    printMatrix(adduct_matrix, rows, columns);

    // Matrix Multiplication -->

    // Multiply the matrices
    for (int i = 0; i < rows; i++)
    {
        for (int j = 0; j < columns; j++)
        {
            for (int k = 0; k < columns; k++)
            {
                product_matrix[i][j] += original_matrix[i][k] * sorted_matrix[k][j];
            }
        }
    }
    // Print the product matrix
    cout << "The Product Matrix is:\n";
    printMatrix(product_matrix, rows, columns);

    // Find the row with the highest value
    for (int i = 0; i < rows; i++)
    {
        int value = 0;
        for (int j = 0; j < columns; j++)
        {
            value += adduct_matrix[i][j];
        }
        high_value.push_back(value);
    }

    int highest_row_index = max_element(high_value.begin(), high_value.end()) - high_value.begin();
    cout << endl
         << "Row with the highest value is : " << highest_row_index + 1 << endl
         << endl;

    return 0;
}
