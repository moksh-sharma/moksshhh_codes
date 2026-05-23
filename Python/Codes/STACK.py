s = []


def isEmpty(stk):
    if stk == []:
        return True
    else:
        return False


def push(stk, item):
    stk.append(item)
    top = len(stk)-1


def pop(stk):
    if isEmpty(stk):
        return "Underflow"
    else:
        item = stk.pop()
        if len(stk) == 0:
            top = None
        else:
            top = len(stk)-1
        return item


def peek(stk):
    if isEmpty(stk):
        return "Underflow"
    else:
        top = len(stk)-1
        return stk[top]


def display(stk):
    if isEmpty(stk):
        print("Stack Empty")
    else:
        top = len(stk)-1
        print(stk[top], "<--TOP")
        for a in range(top-1, -1, -1):
            print(stk[a])


top = None
ch = 1
while True:
    print("STACK IMPLEMENTATION")
    print("1. Push")
    print("2. Pop")
    print("3. Peek")
    print("4. Display")
    print("5. Exit")
    ch = int(input("Enter your choice : "))
    if ch == 1:
        item = int(input("Enter the item to push in the Stack : "))
        push(s, item)
    elif ch == 2:
        item = pop(s)
        if item == "Underflow":
            print("Underflow! Stack is empty")
        else:
            print(f"Poped item is {item}")
    elif ch == 3:
        item = peek(s)
        if item == "Underflow":
            print("Underlfow! Stack is Empty")
        else:
            print(f"Topmost item is : {item}")
    elif ch == 4:
        display(s)

    elif ch == 5:
        break
    else:
        print("Invalid Choice!")
