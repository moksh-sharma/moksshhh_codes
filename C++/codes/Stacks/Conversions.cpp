// write a menu driven program to convert an infix expression to postfix and prefix expression using stack and vice versa.

#include <iostream>
#include <stack>
using namespace std;

int precedence(char c)
{
    if (c == '^')
    {
        return 3;
    }
    else if (c == '*' || c == '/')
    {
        return 2;
    }
    else if (c == '+' || c == '-')
    {
        return 1;
    }
    else
    {
        return -1;
    }
}

string infixToPostfix(string infix)
{
    stack<char> s;
    string postfix = "";
    for (int i = 0; i < infix.length(); i++)
    {
        if ((infix[i] >= 'a' && infix[i] <= 'z') || (infix[i] >= 'A' && infix[i] <= 'Z'))
        {
            postfix += infix[i];
        }
        else if (infix[i] == '(')
        {
            s.push(infix[i]);
        }
        else if (infix[i] == ')')
        {
            while (!s.empty() && s.top() != '(')
            {
                postfix += s.top();
                s.pop();
            }
            if (!s.empty())
            {
                s.pop();
            }
        }
        else
        {
            while (!s.empty() && precedence(infix[i]) <= precedence(s.top()))
            {
                postfix += s.top();
                s.pop();
            }
            s.push(infix[i]);
        }
    }
    while (!s.empty())
    {
        postfix += s.top();
        s.pop();
    }
    return postfix;
}

string infixToPrefix(string infix)
{
    reverse(infix.begin(), infix.end());
    for (int i = 0; i < infix.length(); i++)
    {
        if (infix[i] == '(')
        {
            infix[i] = ')';
            i++;
        }
        else if (infix[i] == ')')
        {
            infix[i] = '(';
            i++;
        }
    }
    string prefix = infixToPostfix(infix);
    reverse(prefix.begin(), prefix.end());
    return prefix;
}

string postfixToInfix(string postfix)
{
    stack<string> s;
    for (int i = 0; i < postfix.length(); i++)
    {
        if (isOperator(postfix[i]))
        {
            string op1 = s.top();
            s.pop();
            string op2 = s.top();
            s.pop();
            string temp = "(" + op2 + postfix[i] + op1 + ")";
            s.push(temp);
        }
        else
        {
            s.push(string(1, postfix[i]));
        }
    }
    return s.top();
}

string postfixToPrefix(string postfix)
{
    stack<string> s;
    for (int i = 0; i < postfix.length(); i++)
    {
        if (isOperator(postfix[i]))
        {
            string op1 = s.top();
            s.pop();
            string op2 = s.top();
            s.pop();
            string temp = postfix[i] + op2 + op1;
            s.push(temp);
        }
        else
        {
            s.push(string(1, postfix[i]));
        }
    }
    return s.top();
}

bool isOperator(char c)
{
    if (c == '+' || c == '-' || c == '*' || c == '/' || c == '^')
    {
        return true;
    }
    return false;
}

int main()
{
    string infix, postfix, prefix;
    int choice;
    cout << "Enter the infix expression : ";
    cin >> infix;
    cout << "1. Infix to Postfix\n2. Infix to Prefix\n3. Postfix to Infix\n4. Postfix to Prefix\n5. Prefix to Infix\n6. Prefix to Postfix\n";
    cout << "Enter your choice : ";
    cin >> choice;
    switch (choice)
    {
    case 1:
        postfix = infixToPostfix(infix);
        cout << "Postfix : " << postfix << endl;
        break;
    case 2:
        prefix = infixToPrefix(infix);
        cout << "Prefix : " << prefix << endl;
        break;
    case 3:
        cout << "Enter the postfix expression : ";
        cin >> postfix;
        infix = postfixToInfix(postfix);
        cout << "Infix : " << infix << endl;
        break;
    case 4:
        cout << "Enter the postfix expression : ";
        cin >> postfix;
        prefix = postfixToPrefix(postfix);
        cout << "Prefix : " << prefix << endl;
        break;
    case 5:
        cout << "Enter the prefix expression : ";
        cin >> prefix;
        reverse(prefix.begin(), prefix.end());
        infix = postfixToInfix(prefix);
        cout << "Infix : " << infix << endl;
        break;
    case 6:
        cout << "Enter the prefix expression : ";
        cin >> prefix;
        reverse(prefix.begin(), prefix.end());
        postfix = infixToPostfix(prefix);
        cout << "Postfix : " << postfix << endl;
        break;
    default:
        cout << "Invalid choice" << endl;
    }
    return 0;
}
