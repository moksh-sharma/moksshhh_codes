original_matrix = []
sorted_matrix = []
adduct_matrix = []
transposed_matrix = original_matrix
rows = int(input("Enter the number of rows : "))
columns = int(input("Enter the number of columns : "))
# input the matrix
for a in range(rows):
    c = []
    q = []
    for b in range(columns):
        d = int(input(f"Enter element {a+1},{b+1} : "))
        c.append(d)
        q.append(d)
    original_matrix.append(q)
    # create a bubble sort for the matrix
    g = len(c)
    for i in range(g):
        for j in range(0, g-i-1):
            if c[j] > c[j+1]:
                c[j], c[j+1] = c[j+1], c[j]
    sorted_matrix.append(c)

# Multiplication of two matrix
for k in range(rows):
    for l in range(columns):
        for m in range(rows):
            adduct_matrix[k][l] += original_matrix[k][m] * sorted_matrix[m][l]
