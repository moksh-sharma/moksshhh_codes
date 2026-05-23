#include <iostream>  // for input and output
#include <algorithm> // for reverse function
#include <cstring>   // for strcat function
#include <string>    // for string functions
using namespace std;

int main()
{
    // string defination
    // string str = "Hello World";
    // string str1("Hello World");
    // string str2{"Hello World"};
    // cout << str << endl;
    // cout << str1 << endl;
    // cout << str2 << endl;
    // string str3;
    // cin >> str3; // cin will only take one word as input and will ignore the rest of the words after space or tab or newline character is encountered.
    // cout << str3 << endl;
    // string str4;
    // getline(cin, str4); // getline will take the whole line as input.
    // cout << str4 << endl;
    // char str5 = 'a';
    // cout << int(str5) << endl; // will print 97 as ASCII value of 'a' is 97.

    // string functions

    // reverse a string
    string str6 = "Hello World";
    reverse(str6.begin(), str6.end());
    cout << str6 << endl;
    // substring function
    string str7 = "Hello World";
    string str8 = str7.substr(6, 5);
    cout << str8 << endl;
    // concatenate two strings
    string str9 = "Hello";
    string str10 = "World";
    string str11 = str9 + " " + str10;
    cout << str11 << endl;
    // strcat function
    char str12[20] = "Hello";
    char str13[20] = "World";
    strcat(str12, str13);
    cout << str12 << endl;
    // push_back function
    string str14 = "Hello";
    str14.push_back(' ');
    str14.push_back('W');
    str14.push_back('o');
    str14.push_back('r');
    str14.push_back('l');
    str14.push_back('d');
    cout << str14 << endl;
    // size function
    string str15 = "Hello World";
    cout << str15.size() << endl;
    // length function
    string str16 = "Hello World";
    cout << str16.length() << endl;
    // to_string function
    int a = 10;
    string str17 = to_string(a);
    cout << str17 << endl;

    return 0;
}
// // given a string str, sort the given string.
// // constraint: string contains only alphabets.
// #include <iostream>
// #include <algorithm>
// #include <string>
// using namespace std;
// int main()
// {
//     string str;
//     cin >> str;
//     sort(str.begin(), str.end());
//     cout << str << endl;
//     return 0;
// }

// // given two strings str1 and str2, return true if str1 is an anagram of str2, otherwise return false.
// // constraint: strings contains only lowercase alphabets.
// #include <iostream>
// #include <algorithm>
// #include <string>
// using namespace std;
// int main()
// {
//     string str1, str2;
//     cin >> str1 >> str2;
//     sort(str1.begin(), str1.end());
//     sort(str2.begin(), str2.end());
//     if (str1 == str2)
//     {
//         cout << "true" << endl;
//     }
//     else
//     {
//         cout << "false" << endl;
//     }
//     return 0;
// }

// // given two strings str1 and str2, return true if they are isomorphic, otherwise return false.
// //  constraint: String contains only lowercase alphabets.
// #include <iostream>  //for cin and cout
// #include <algorithm> //for sort
// #include <string>    //for string
// using namespace std;
// int main()
// {
//     string str1, str2;
//     cin >> str1 >> str2;
//     int arr1[26] = {0};
//     int arr2[26] = {0};
//     for (int i = 0; i < str1.size(); i++)
//     {
//         arr1[str1[i] - 'a']++;
//     }
//     for (int i = 0; i < str2.size(); i++)
//     {
//         arr2[str2[i] - 'a']++;
//     }
//     for (int i = 0; i < 26; i++)
//     {
//         if (arr1[i] != arr2[i])
//         {
//             cout << "false" << endl;
//             return 0;
//         }
//     }
//     cout << "true" << endl;
//     return 0;
// }

// // given an array of strings. write a program to find the longest common prefix string amongst an array of strings.
// // if there is no common prefix, return an empty string "".
// // constraint: all given inputs are in lowercase letters a-z.
// #include <iostream>
// #include <algorithm>
// #include <string>
// using namespace std;
// int main()
// {
//     int n;
//     cin >> n;
//     string arr[n];
//     for (int i = 0; i < n; i++)
//     {
//         cin >> arr[i];
//     }
//     sort(arr, arr + n);
//     string str = arr[0];
//     string str1 = arr[n - 1];
//     int i = 0;
//     while (i < str.size() && i < str1.size())
//     {
//         if (str[i] == str1[i])
//         {
//             cout << str[i];
//         }
//         else
//         {
//             break;
//         }
//         i++;
//     }
//     return 0;
// }
// //  an encoded string (s) is given, and the task is to decode it. the pattern in which the strings were encoded were as follows original string: abbbababbbababbbab encoded string : "3[a3[b]1[ab]]".
// //  note: num k no. of times string s is repeated and encoded as k[s].
// //  constraint: number of repeated substring is in the range 1-10.
// #include <iostream>
// #include <algorithm>
// #include <string>
// using namespace std;
// int main()
// {
//     string str;
//     cin >> str;
//     int n = str.size();
//     int i = 0;
//     while (i < n)
//     {
//         if (str[i] == ']')
//         {
//             string temp = "";
//             while (str[i] != '[')
//             {
//                 temp += str[i];
//                 i--;
//             }
//             reverse(temp.begin(), temp.end());
//             i--;
//             int num = 0;
//             int base = 1;
//             while (i >= 0 && str[i] >= '0' && str[i] <= '9')
//             {
//                 num = num + (str[i] - '0') * base;
//                 base = base * 10;
//                 i--;
//             }
//             string ans = "";
//             while (num--)
//             {
//                 ans += temp;
//             }
//             str.replace(i + 1, temp.size() + 2, ans);
//             i = i + ans.size();
//         }
//         else
//         {
//             i++;
//         }
//     }
//     for (int i = 0; i < str.size(); i++)
//     {
//         if (str[i] == '[' || str[i] == ']')
//         {
//             str.erase(i, 1);
//         }
//     }
//     str.erase(-1);
//     cout << str << endl;
//     return 0;
// }

// // Given a binary string and an integer k, return  the maximum number of consecutive 1's in the array if you can flip at most k 0's.
// #include <iostream>
// #include <algorithm>
// #include <string>
// using namespace std;
// int main()
// {
//     string str;
//     cin >> str;
//     int k;
//     cin >> k;
//     int i = 0;
//     int j = 0;
//     int ans = 0;
//     int count = 0;
//     while (j < str.size())
//     {
//         if (str[j] == '0')
//         {
//             count++;
//         }
//         while (count > k)
//         {
//             if (str[i] == '0')
//             {
//                 count--;
//             }
//             i++;
//         }
//         ans = max(ans, j - i + 1);
//         j++;
//     }
//     cout << ans << endl;
//     return 0;
// }
