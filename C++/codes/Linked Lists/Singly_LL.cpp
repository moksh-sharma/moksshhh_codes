#include <iostream>
using namespace std;

class node
{
public:
    int data;
    node *next;

    node(int data)
    {
        this->data = data;
        this->next = nullptr;
    }
};

void print(node *head)
{
    if (head == nullptr)
    {
        cout << "Empty LL !!!" << endl;
        return;
    }

    node *temp = head;
    while (temp != nullptr)
    {
        cout << temp->data << " ";
        temp = temp->next;
    }
    cout << endl;
}

void insertAtHead(node *&head, node *&tail, int data)
{
    node *temp = new node(data);
    temp->next = head;
    head = temp;

    if (tail == nullptr) // First node
        tail = temp;
}

void insertAtTail(node *&head, node *&tail, int data)
{
    node *temp = new node(data);

    if (head == nullptr)
    {
        head = temp;
        tail = temp;
        return;
    }

    tail->next = temp;
    tail = temp;
}

void insertAtPosition(node *&head, node *&tail, int data, int position)
{
    if (position <= 1 || head == nullptr)
    {
        insertAtHead(head, tail, data);
        return;
    }

    node *temp = head;
    int cnt = 1;

    while (cnt < position - 1 && temp->next != nullptr)
    {
        temp = temp->next;
        cnt++;
    }

    // Insert at tail if temp->next is nullptr
    if (temp->next == nullptr)
    {
        insertAtTail(head, tail, data);
        return;
    }

    node *newnode = new node(data);
    newnode->next = temp->next;
    temp->next = newnode;
}

void deletenode(node *&head, int position)
{
    if (head == nullptr)
        return;

    if (position == 1)
    {
        node *temp = head;
        head = head->next;
        temp->next = nullptr;
        delete temp;
        return;
    }

    node *curr = head;
    node *prev = nullptr;
    int cnt = 1;

    while (cnt < position && curr != nullptr)
    {
        prev = curr;
        curr = curr->next;
        cnt++;
    }

    if (curr == nullptr) // Position out of bounds
        return;

    prev->next = curr->next;
    curr->next = nullptr;
    delete curr;
}

void reverseLL(node *&head)
{
    node *prev = nullptr;
    node *curr = head;
    node *next = nullptr;

    while (curr != nullptr)
    {
        next = curr->next;
        curr->next = prev;
        prev = curr;
        curr = next;
    }
    head = prev;
}

node *reverseLLRecursive(node *head)
{
    if (head == nullptr || head->next == nullptr)
    {
        return head;
    }

    node *newhead = reverseLLRecursive(head->next);
    head->next->next = head;
    head->next = nullptr;
    return newhead;
}

// Utility function to create a copy of the linked list
node *copyList(node *head)
{
    if (head == nullptr)
        return nullptr;

    node *newHead = nullptr;
    node *newTail = nullptr;
    node *current = head;

    while (current != nullptr)
    {
        insertAtTail(newHead, newTail, current->data);
        current = current->next;
    }

    return newHead;
}

// Function to get the length of the linked list
int getLength(node *head)
{
    int count = 0;
    while (head != nullptr)
    {
        count++;
        head = head->next;
    }
    return count;
}

// Bubble Sort for Linked List
void bubbleSort(node *head)
{
    if (head == nullptr || head->next == nullptr)
        return;

    bool swapped;
    node *ptr1;
    node *lptr = nullptr;

    do
    {
        swapped = false;
        ptr1 = head;

        while (ptr1->next != lptr)
        {
            if (ptr1->data > ptr1->next->data)
            {
                // Swap data
                int temp = ptr1->data;
                ptr1->data = ptr1->next->data;
                ptr1->next->data = temp;
                swapped = true;
            }
            ptr1 = ptr1->next;
        }
        lptr = ptr1;
    } while (swapped);
}

// Helper function to find the middle of the linked list
node *getMiddle(node *head)
{
    if (head == nullptr)
        return head;

    node *slow = head;
    node *fast = head;
    node *prev = nullptr;

    while (fast != nullptr && fast->next != nullptr)
    {
        prev = slow;
        slow = slow->next;
        fast = fast->next->next;
    }

    // Split the list into two halves
    if (prev != nullptr)
        prev->next = nullptr;

    return slow;
}

// Helper function to merge two sorted linked lists
node *merge(node *a, node *b)
{
    if (a == nullptr)
        return b;
    if (b == nullptr)
        return a;

    node *result = nullptr;

    if (a->data <= b->data)
    {
        result = a;
        result->next = merge(a->next, b);
    }
    else
    {
        result = b;
        result->next = merge(a, b->next);
    }

    return result;
}

// Merge Sort for Linked List
node *mergeSort(node *head)
{
    if (head == nullptr || head->next == nullptr)
        return head;

    // Get the middle of the list
    node *middle = getMiddle(head);

    // Recursively sort both halves
    node *left = mergeSort(head);
    node *right = mergeSort(middle);

    // Merge the sorted halves
    return merge(left, right);
}

// Helper function to get the last node of the linked list
node *getTail(node *head)
{
    while (head != nullptr && head->next != nullptr)
        head = head->next;
    return head;
}

// Partition function for Quick Sort
node *partition(node *head, node *end, node *&newHead, node *&newEnd)
{
    node *pivot = end;
    node *prev = nullptr, *cur = head, *tail = pivot;

    while (cur != pivot)
    {
        if (cur->data < pivot->data)
        {
            if (newHead == nullptr)
                newHead = cur;

            prev = cur;
            cur = cur->next;
        }
        else
        {
            if (prev)
                prev->next = cur->next;
            node *tmp = cur->next;
            cur->next = nullptr;
            tail->next = cur;
            tail = cur;
            cur = tmp;
        }
    }

    if (newHead == nullptr)
        newHead = pivot;

    newEnd = tail;
    return pivot;
}

// Recursive function for Quick Sort
node *quickSortRecur(node *head, node *end)
{
    if (!head || head == end)
        return head;

    node *newHead = nullptr, *newEnd = nullptr;

    node *pivot = partition(head, end, newHead, newEnd);

    if (newHead != pivot)
    {
        node *tmp = newHead;
        while (tmp->next != pivot)
            tmp = tmp->next;
        tmp->next = nullptr;

        newHead = quickSortRecur(newHead, tmp);

        tmp = getTail(newHead);
        tmp->next = pivot;
    }

    pivot->next = quickSortRecur(pivot->next, newEnd);

    return newHead;
}

// Quick Sort for Linked List
node *quickSort(node *head)
{
    return quickSortRecur(head, getTail(head));
}

void displayMenu()
{
    cout << "\n============ LINKED LIST OPERATIONS ============" << endl;
    cout << "1. Insert at Head" << endl;
    cout << "2. Insert at Tail" << endl;
    cout << "3. Insert at Position" << endl;
    cout << "4. Delete Node at Position" << endl;
    cout << "5. Display List" << endl;
    cout << "6. Reverse List (Iterative)" << endl;
    cout << "7. Reverse List (Recursive)" << endl;
    cout << "8. Sort List - Bubble Sort" << endl;
    cout << "9. Sort List - Merge Sort" << endl;
    cout << "10. Sort List - Quick Sort" << endl;
    cout << "11. Get List Length" << endl;
    cout << "12. Clear List" << endl;
    cout << "0. Exit" << endl;
    cout << "=================================================" << endl;
    cout << "Enter your choice: ";
}

void clearList(node *&head, node *&tail)
{
    while (head != nullptr)
    {
        node *temp = head;
        head = head->next;
        delete temp;
    }
    tail = nullptr;
    cout << "List cleared successfully!" << endl;
}

int main()
{
    node *head = nullptr;
    node *tail = nullptr;
    int choice, data, position;

    cout << "Welcome to Interactive Linked List Program!" << endl;

    while (true)
    {
        displayMenu();
        cin >> choice;

        switch (choice)
        {
        case 1:
            cout << "Enter data to insert at head: ";
            cin >> data;
            insertAtHead(head, tail, data);
            cout << "Data inserted at head successfully!" << endl;
            break;

        case 2:
            cout << "Enter data to insert at tail: ";
            cin >> data;
            insertAtTail(head, tail, data);
            cout << "Data inserted at tail successfully!" << endl;
            break;

        case 3:
            cout << "Enter data to insert: ";
            cin >> data;
            cout << "Enter position (1-based): ";
            cin >> position;
            insertAtPosition(head, tail, data, position);
            cout << "Data inserted at position " << position << " successfully!" << endl;
            break;

        case 4:
            if (head == nullptr)
            {
                cout << "List is empty! Cannot delete." << endl;
                break;
            }
            cout << "Enter position to delete (1-based): ";
            cin >> position;
            deletenode(head, position);
            cout << "Node at position " << position << " deleted successfully!" << endl;
            break;

        case 5:
            cout << "Current Linked List: ";
            print(head);
            break;

        case 6:
            if (head == nullptr)
            {
                cout << "List is empty!" << endl;
                break;
            }
            reverseLL(head);
            cout << "List reversed successfully (Iterative)!" << endl;
            cout << "Updated List: ";
            print(head);
            break;

        case 7:
            if (head == nullptr)
            {
                cout << "List is empty!" << endl;
                break;
            }
            head = reverseLLRecursive(head);
            // Update tail after recursive reversal
            tail = head;
            while (tail != nullptr && tail->next != nullptr)
                tail = tail->next;
            cout << "List reversed successfully (Recursive)!" << endl;
            cout << "Updated List: ";
            print(head);
            break;

        case 8:
            if (head == nullptr)
            {
                cout << "List is empty!" << endl;
                break;
            }
            cout << "Before Bubble Sort: ";
            print(head);
            bubbleSort(head);
            cout << "After Bubble Sort: ";
            print(head);
            break;

        case 9:
            if (head == nullptr)
            {
                cout << "List is empty!" << endl;
                break;
            }
            cout << "Before Merge Sort: ";
            print(head);
            head = mergeSort(head);
            // Update tail after merge sort
            tail = head;
            while (tail != nullptr && tail->next != nullptr)
                tail = tail->next;
            cout << "After Merge Sort: ";
            print(head);
            break;

        case 10:
            if (head == nullptr)
            {
                cout << "List is empty!" << endl;
                break;
            }
            cout << "Before Quick Sort: ";
            print(head);
            head = quickSort(head);
            // Update tail after quick sort
            tail = head;
            while (tail != nullptr && tail->next != nullptr)
                tail = tail->next;
            cout << "After Quick Sort: ";
            print(head);
            break;

        case 11:
            cout << "Length of the list: " << getLength(head) << endl;
            break;

        case 12:
            clearList(head, tail);
            break;

        case 0:
            cout << "Thank you for using the Linked List Program!" << endl;
            // Clean up memory before exit
            clearList(head, tail);
            return 0;

        default:
            cout << "Invalid choice! Please try again." << endl;
            break;
        }

        cout << "\nPress Enter to continue...";
        cin.ignore();
        cin.get();
    }

    return 0;
}