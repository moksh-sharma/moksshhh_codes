#include <iostream>
#include <unistd.h>
#include <sys/types.h>
#include <sys/wait.h>
#include <cstring>

using namespace std;

#define BUFFER_SIZE 1024

int main()
{
    int parentToChild[2], childToParent[2];
    char buffer[BUFFER_SIZE];

    if (pipe(parentToChild) == -1 || pipe(childToParent) == -1)
    {
        cerr << "Pipe creation failed!" << endl;
        return 1;
    }

    pid_t pid = fork();

    if (pid < 0)
    {
        cerr << "Fork failed!" << endl;
        return 1;
    }
    else if (pid > 0)
    {
        close(parentToChild[0]);
        close(childToParent[1]);

        cout << "Enter a message: ";
        string input;
        getline(cin, input);

        write(parentToChild[1], input.c_str(), input.size() + 1);
        close(parentToChild[1]);

        read(childToParent[0], buffer, BUFFER_SIZE);
        cout << "Parent received: " << buffer << endl;
        close(childToParent[0]);
    }
    else
    {
        close(parentToChild[1]);
        close(childToParent[0]);

        read(parentToChild[0], buffer, BUFFER_SIZE);
        cout << "Child received: " << buffer << endl;
        close(parentToChild[0]);

        string response = "Child: Received your message - '" + string(buffer) + "'";
        write(childToParent[1], response.c_str(), response.size() + 1);
        close(childToParent[1]);
    }

    return 0;
}
