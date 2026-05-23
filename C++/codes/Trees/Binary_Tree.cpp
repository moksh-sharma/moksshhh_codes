#include <iostream>
#include <queue> // for queue
using namespace std;

// Binary tree node
class node
{
public:
    int data;
    node *left;
    node *right;
    node(int val)
    {
        this->data = val;
        this->left = NULL;
        this->right = NULL;
    }
};

// Insertion in binary tree
void insert(node *&root)
{
    int data;
    cout << "Enter data : ";
    cin >> data;
    if (data == -1) // if data is -1 then no node is created
    {
        root = NULL;
        return;
    }
    root = new node(data);
    cout << "Enter left child of " << data << endl;
    insert(root->left); // left child
    cout << "Enter right child of " << data << endl;
    insert(root->right); // right child
}

// level order traversal --> level by level traversal
void levelOrder(node *root)
{

    queue<node *> q;   // queue of node type
    q.push(root);      // push root node
    q.push(NULL);      // push NULL to indicate end of level
    while (!q.empty()) // while queue is not empty
    {
        node *temp = q.front(); // get front element
        q.pop();                // pop front element
        if (temp == NULL)       // if temp is NULL then print new line and push NULL to indicate end of level
        {
            cout << endl;
            if (!q.empty())
            {
                q.push(NULL); // push NULL to indicate end of level
            }
        }
        else
        {
            cout << temp->data << " ";
            if (temp->left != NULL) // if left child is not NULL then push left child
            {
                q.push(temp->left);
            }
            if (temp->right != NULL) // if right child is not NULL then push right child
            {
                q.push(temp->right);
            }
        }
    }
}

// inorder traversal --> left, node, right (L-N-R)
void inorder(node *root)
{
    if (root == NULL)
    {
        return;
    }
    inorder(root->left);
    cout << root->data << " ";
    inorder(root->right);
}

// preorder traversal --> node, left, right (N-L-R)
void preorder(node *root)
{
    if (root == NULL)
    {
        return;
    }
    cout << root->data << " ";
    preorder(root->left);
    preorder(root->right);
}

// postorder traversal --> left, right, node (L-R-N)
void postorder(node *root)
{
    if (root == NULL)
    {
        return;
    }
    postorder(root->left);
    postorder(root->right);
    cout << root->data << " ";
}

// coutn number fo leaf nodes in a tree
void cntleaf(node *root, int &cnt)
{
    if (root == NULL)
    {
        return;
    }
    if (root->left == NULL && root->right == NULL)
    {
        cnt++;
    }
    cntleaf(root->left, cnt);
    cntleaf(root->right, cnt);
}

int main()
{
    node *root = NULL;
    // 1 2 4 -1 -1 5 -1 -1 3 6 -1 -1 7 -1 -1
    insert(root);
    cout << endl
         << "Level order traversal : " << endl;
    levelOrder(root);
    cout << endl
         << "Inorder traversal : " << endl;
    inorder(root);
    cout << endl
         << "Preorder traversal : " << endl;
    preorder(root);
    cout << endl
         << "Postorder traversal : " << endl;
    postorder(root);
    cout << endl;
    int cnt = 0;
    cntleaf(root, cnt);
    cout << "Number of leaf nodes : " << cnt << endl;

    return 0;
}