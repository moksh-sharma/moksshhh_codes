import numpy as np

# Create a 2D array
arr = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9]])

# 1. Reshape - Change the shape of the array
reshaped = arr.reshape(1, 9)
print("Reshaped Array (1, 9):")
print(reshaped)

# 2. Flatten - Convert the array to 1D
flattened = arr.flatten()
print("\nFlattened Array:")
print(flattened)

# 3. Ravel - Convert the array to 1D (attempts to avoid copying)
raveled = arr.ravel()
print("\nRaveled Array:")
print(raveled)

# 4. Transpose - Swap rows and columns
transposed = arr.transpose()
print("\nTransposed Array:")
print(transposed)

# 5. Swapaxes - Swap specified axes
swapped_axes = arr.swapaxes(0, 1)
print("\nArray with swapped axes (0, 1):")
print(swapped_axes)

# 6. Expand_dims - Add a new axis at the specified position
expanded = np.expand_dims(arr, axis=0)
print("\nExpanded Array (new axis at position 0):")
print(expanded)
