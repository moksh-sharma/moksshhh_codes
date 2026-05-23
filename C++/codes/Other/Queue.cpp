#include <iostream>
using namespace std;
class Queue
{
public:
    // Structure of queue
    int *arr;
    int front;
    int rear;
    int n;

    // Constructor
    Queue(int size)
    {
        arr = new int[size];
        front = -1;
        rear = -1;
        n = size;
    }

    // Function to add element in queue
    void enqueue(int x)
    {
        if (rear == n - 1)
        {
            cout << "Queue is full" << endl;
            return;
        }
        if (front == -1)
        {
            front++;
        }
        rear++;
        arr[rear] = x;
    }

    // Function to remove element from queue
    void dequeue()
    {
        if (front == -1)
        {
            cout << "Queue is empty" << endl;
            return;
        }
        front++;
    }

    // Function to get front element of queue
    int peek()
    {
        if (front == -1)
        {
            cout << "Queue is empty" << endl;
            return -1;
        }
        return arr[front];
    }

    // Function to check if queue is empty
    void empty()
    {
        if (front == -1)
        {
            cout << "Queue is empty" << endl;
        }
        cout << "Queue is not empty" << endl;
    }

    // Function print queue
    void print()
    {
        if (front == -1)
        {
            cout << "Queue is empty" << endl;
            return;
        }
        cout << "Queue is : ";
        for (int i = front; i <= rear; i++)
        {
            cout << arr[i] << " ";
        }
        cout << endl;
    }
};
int main()
{
    Queue *q = new Queue(5);
    q->enqueue(1);
    q->enqueue(2);
    q->enqueue(3);
    q->enqueue(4);
    q->enqueue(5);
    q->print();
    cout << "Top element : " << q->peek() << endl;
    q->dequeue();
    q->print();
    cout << "Top element : " << q->peek() << endl;
    q->empty();

    return 0;
}