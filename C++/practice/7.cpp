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
        this->next = NULL;
    }
};
void insertAtHead(node *&head, int data)
{
    node *temp = new node(data);
    temp->next = head;
    temp = head;
}
void insertAtTail(node *&tail, int data)
{
    node *temp = new node(data);
    tail->next = temp;
    tail = temp;
}
void insertAtPosition(node *&head, node *&tail, int data, int position)
{
    if (position == 1)
    {
        node *temp = new node(data);
        temp->next = head;
        head = temp;
        return;
    }
    node *temphead = head;
    int cnt = 1;
    while (cnt < position - 1)
    {
        temphead = temphead->next;
        cnt++;
    }
    if (temphead->next == NULL)
    {
        node *tempt = new node(data);
        tail->next = tempt;
        tail = tempt;
        return;
    }
    node *newnode = new node(data);
    newnode->next = temphead->next;
    temphead->next = newnode;
}

void deletenode(node *&head, int position)
{
    if (position == 1)
    {
        node *temp = head;
        head = head->next;
        temp->next = NULL;
        delete temp;
        return;
    }
    else
    {
        node *curr = head;
        node *prev = NULL;
        int cnt = 1;
        while (cnt < position)
        {
            prev = curr;
            curr = curr->next;
            cnt++;
        }
        prev->next = curr->next;
        curr->next = NULL;
        delete curr;
    }
}
void deletelastnode(node *&head)
{
    node *curr = head;
    node *prev = NULL;
    while (curr->next != NULL)
    {
        prev = curr;
        curr = curr->next;
    }
    prev->next = NULL;
    delete curr;
}
void deletefirstnode(node *&head)
{
    node *temp = head;
    head = head->next;
    temp->next = NULL;
    delete temp;
}
int main()
{

    return 0;
}