# Binary search in python

def binary_search(arr, x):
    low = 0
    high = len(arr) - 1
    mid = 0

    while low <= high:
        mid = (high + low) // 2

        if arr[mid] < x:
            low = mid + 1

        elif arr[mid] > x:
            high = mid - 1

        else:
            return mid

    return -1


arr = []
n = int(input("Enter number of elements : "))
for i in range(0, n):
    a = int(input(f"Enter element {i+1}: "))
    arr.append(a)
result = binary_search(arr, n)

if result != -1:
    print("Element is present at index", str(result))
else:
    print("Element is not present in array")
