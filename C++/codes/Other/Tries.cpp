#include <iostream>
using namespace std;

class TrieNode
{
public:
    char data;
    TrieNode *children[26];
    bool isTerminal;
    TrieNode(char ch)
    {
        data = ch;
        for (int i = 0; i < 26; i++)
        {
            children[i] = NULL;
        }
        isTerminal = false;
    }
};

class Trie
{
public:
    // Root node
    TrieNode *root;
    // Constructor
    Trie()
    {
        root = new TrieNode('\0');
    }

    // INSERTION
    void insertUtil(TrieNode *root, string word) // root is the current node and word is the string to be inserted
    {
        if (word.length() == 0)
        {
            root->isTerminal = true;
            return;
        }
        // Word is in small letters
        int index = word[0] - 'a';
        TrieNode *child;
        // present
        if (root->children[index] != NULL)
        {
            child = root->children[index];
        }
        else
        {
            // absent
            child = new TrieNode(word[0]);
            root->children[index] = child;
        }
        // Recursive call
        insertUtil(child, word.substr(1));
    }
    void insert(string word)
    {
        insertUtil(root, word);
    }

    // SEARCH
    bool searchUtil(TrieNode *root, string word)
    {
        if (word.length() == 0)
        {
            return root->isTerminal;
        }
        int index = word[0] - 'a';
        if (root->children[index] == NULL)
        {
            return false;
        }
        return searchUtil(root->children[index], word.substr(1));
    }
    bool search(string word)
    {
        return searchUtil(root, word);
    }

    // DELETION
    void deleteUtil(TrieNode *root, string word)
    {
        if (word.length() == 0)
        {
            root->isTerminal = false;
            return;
        }
        int index = word[0] - 'a';
        if (root->children[index] == NULL)
        {
            return;
        }
        deleteUtil(root->children[index], word.substr(1));
        // Remove the node if it is useless
        TrieNode *child = root->children[index];
        for (int i = 0; i < 26; i++)
        {
            if (child->children[i] != NULL)
            {
                return;
            }
        }
        delete child;
        root->children[index] = NULL;
    }
    void deleteWord(string word)
    {
        deleteUtil(root, word);
    }
};

int main()
{
    Trie *t = new Trie();
    // Insertion
    t->insert("apple");
    t->insert("appl");
    t->insert("app");
    t->insert("ap");
    t->insert("a");

    // Searching
    cout << "Present or not : " << t->search("apple") << endl;
    cout << "Present or not : " << t->search("appl") << endl;
    cout << "Present or not : " << t->search("appp") << endl;

    // Deletion
    t->deleteWord("apple");
    cout << "Present or not : " << t->search("apple") << endl;

    return 0;
}