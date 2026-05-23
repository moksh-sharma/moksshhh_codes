m = []


def display():
    print(f"Your list is : {m}")


def insert():
    ch = "y"
    while ch == "y":
        v = int(input("Enter element : "))
        m.append(v)
        ch = input("press y to continue adding elements : ")


def remove():
    e = int(input("Enter element to remove : "))
    m.remove(e)


def sort():
    n = len(m)
    for i in range(n):
        for j in range(0, n-i-1):
            if m[j] > m[j+1]:
                m[j], m[j+1] = m[j+1], m[j]


choice = "y"
while choice == "y":
    choice2 = int(input("\npress 1. to display the list\npress 2. to insert an element in the list\npress 3. to remove an element from the list\npress 4. to sort the list\nEnter your choice : "))
    if choice2 == 1:
        display()
    elif choice2 == 2:
        insert()
    elif choice2 == 3:
        remove()
    elif choice2 == 4:
        sort()
    else:
        print("INVALID CHOICE !!!")
    choice = input("Enter your choice  : ")
