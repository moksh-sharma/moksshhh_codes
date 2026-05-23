import random
import string
letters = string.ascii_letters
letters = list(letters)


def encode():
    user_input = input("\nEnter your word to encode : ")
    user_input = list(user_input)
    if len(user_input) > 3:
        user_input.append(user_input[0])
        user_input.pop(0)
        front = []
        back = []
        for i in range(3):
            a = random.choice(letters)
            b = random.choice(letters)
            front.append(a)
            back.append(b)
        front.extend(user_input)
        front.extend(back)
        final = ("".join(front))
        print(final)
    else:
        print("".join(user_input[::-1]))


def decode():
    user_input = input("\nEnter word to deocde : ")
    user_input = list(user_input)
    if len(user_input) > 3:
        del user_input[0:3]
        del user_input[-3::1]
        list1 = list(user_input[-1])
        user_input.pop(-1)
        list1.extend(user_input)
        print("".join(list1))
    else:
        print("".join(user_input[::-1]))


ch = "y"
while ch == "y":
    choice = input(
        "Press '1' to encode a word\nPress '2' to decode a word\n>>> ")
    if choice == '1':
        encode()
    elif choice == '2':
        decode()
    else:
        print("INVALID CHOICE !!!")
    ch = input("\nDo you want to continue (Y/N) ? >>> ")
