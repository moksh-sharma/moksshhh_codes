#include <iostream>
using namespace std;

// circular linked list
class Node
{
public:
    int data;
    Node *next;

    Node(int d)
    {
        this->data = d;
        this->next = NULL;
    }
};

// insert at head of circular linked list
void insertAtHead(Node *&head, int d)
{
    Node *n = new Node(d);
    Node *temp = head;
    n->next = head;

    if (temp != NULL)
    {
        while (temp->next != head)
        {
            temp = temp->next;
        }
        temp->next = n;
    }
    else
    {
        n->next = n;
    }
    head = n;
}

// insert at tail of circular linked list
void insertAtTail(Node *&head, int d)
{
    Node *n = new Node(d);
    Node *temp = head;

    if (temp != NULL)
    {
        while (temp->next != head)
        {
            temp = temp->next;
        }
        temp->next = n;
        n->next = head;
    }
    else
    {
        n->next = n;
        head = n;
    }
}

// Insert at position in circular linked list
void insertAtPosition(Node *&head, int d, int p)
{
    if (p == 0)
    {
        insertAtHead(head, d);
    }
    else
    {
        Node *temp = head;
        int cnt = 1;
        while (cnt < p - 1)
        {
            temp = temp->next;
            cnt++;
        }
        Node *newnode = new Node(d);
        newnode->next = temp->next;
        temp->next = newnode;
    }
}

// delete element in circular linked list at the position
void deleteElement(Node *&head, int p)
{
    Node *temp = head;
    if (p == 1)
    {
        while (temp->next != head)
        {
            temp = temp->next;
        }
        Node *todelete = head;
        temp->next = head->next;
        head = head->next;
        delete todelete;
    }
    else
    {
        int cnt = 1;
        while (cnt < p - 1)
        {
            temp = temp->next;
            cnt++;
        }
        Node *todelete = temp->next;
        temp->next = temp->next->next;
        delete todelete;
    }
}

// print circular linked list
void print(Node *head)
{
    Node *temp = head;
    if (head != NULL)
    {
        do
        {
            cout << temp->data << " ";
            temp = temp->next;
        } while (temp != head);
    }
    cout << endl;
}

void reverse(Node *&head)
{
    Node *prev = NULL;
    Node *current = head;
    Node *next;

    do
    {
        next = current->next;
        current->next = prev;
        prev = current;
        current = next;
    } while (current != head);

    head->next = prev;
    head = prev;
}

// main function

int main()
{

    Node *head = NULL;
    insertAtHead(head, 2);        // 2
    insertAtHead(head, 1);        // 1 2
    insertAtTail(head, 3);        // 1 2 3
    insertAtTail(head, 4);        // 1 2 3 4
    insertAtPosition(head, 5, 5); // 1 2 3 4 5
    insertAtPosition(head, 6, 6); // 1 2 3 4 5 6
    cout << "Original LL : ";
    print(head);
    reverse(head);
    cout << "Reversed LL : ";
    print(head);

    deleteElement(head, 1);
    print(head);
    deleteElement(head, 3);
    print(head);
    return 0;
}