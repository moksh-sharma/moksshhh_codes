# a = input("Enter a number : ")
# print(f"Multiplication table of {a} is : ")
# try:
#     for i in range(1, 11):
#         print(f"{int(a)} X {i} = {int(a)*i}")
# except Exception as e:
#     print("Invalid input !")
# finally:
#     print("I am always executed !")
# # but when the above code is under a function, the finally block is not executed
# # for example:


# def table():
#     a = input("Enter a number : ")
#     print(f"Multiplication table of {a} is : ")
#     try:
#         for i in range(1, 11):
#             print(f"{int(a)} X {i} = {int(a)*i}")
#     except Exception as e:
#         print("Invalid input !")
#     finally:
#         print("I am always executed !")


# table()


# ALL ERRORS IN PYTHON -->

# BaseException
#  ├── BaseExceptionGroup
#  ├── GeneratorExit
#  ├── KeyboardInterrupt
#  ├── SystemExit
#  └── Exception
#       ├── ArithmeticError --> errors that occur during numeric calculations
#       │    ├── FloatingPointError --> errors that occur during numeric calculations
#       │    ├── OverflowError --> errors that occur during numeric calculations
#       │    └── ZeroDivisionError --> errors that occur during numeric calculations
#       ├── AssertionError --> errors that occur during numeric calculations
#       ├── AttributeError --> errors that occur during numeric calculations
#       ├── BufferError --> errors that occur during numeric calculations
#       ├── EOFError --> errors that occur during numeric calculations
#       ├── ExceptionGroup [BaseExceptionGroup] --> errors that occur during numeric calculations
#       ├── ImportError --> errors that occur during numeric calculations
#       │    └── ModuleNotFoundError --> errors that occur during numeric calculations
#       ├── LookupError --> errors that occur during numeric calculations
#       │    ├── IndexError --> errors that occur during numeric calculations
#       │    └── KeyError --> errors that occur during numeric calculations
#       ├── MemoryError --> errors that occur during numeric calculations
#       ├── NameError --> errors that occur during numeric calculations
#       │    └── UnboundLocalError --> errors that occur during numeric calculations
#       ├── OSError --> errors that occur during numeric calculations
#       │    ├── BlockingIOError --> errors that occur during numeric calculations
#       │    ├── ChildProcessError --> errors that occur during numeric calculations
#       │    ├── ConnectionError --> errors that occur during numeric calculations
#       │    │    ├── BrokenPipeError --> errors that occur during numeric calculations
#       │    │    ├── ConnectionAbortedError --> errors that occur during numeric calculations
#       │    │    ├── ConnectionRefusedError --> errors that occur during numeric calculations
#       │    │    └── ConnectionResetError --> errors that occur during numeric calculations
#       │    ├── FileExistsError --> errors that occur during numeric calculations
#       │    ├── FileNotFoundError --> errors that occur during numeric calculations
#       │    ├── InterruptedError --> errors that occur during numeric calculations
#       │    ├── IsADirectoryError --> errors that occur during numeric calculations
#       │    ├── NotADirectoryError --> errors that occur during numeric calculations
#       │    ├── PermissionError --> errors that occur during numeric calculations
#       │    ├── ProcessLookupError --> errors that occur during numeric calculations
#       │    └── TimeoutError --> errors that occur during numeric calculations
#       ├── ReferenceError --> errors that occur during numeric calculations
#       ├── RuntimeError --> errors that occur during numeric calculations
#       │    ├── NotImplementedError --> errors that occur during numeric calculations
#       │    └── RecursionError --> errors that occur during numeric calculations
#       ├── StopAsyncIteration --> errors that occur during numeric calculations
#       ├── StopIteration --> errors that occur during numeric calculations
#       ├── SyntaxError --> errors that occur during numeric calculations
#       │    └── IndentationError --> errors that occur during numeric calculations
#       │         └── TabError --> errors that occur during numeric calculations
#       ├── SystemError --> errors that occur during numeric calculations
#       ├── TypeError --> errors that occur during numeric calculations
#       ├── ValueError --> errors that occur during numeric calculations
#       │    └── UnicodeError --> errors that occur during numeric calculations
#       │         ├── UnicodeDecodeError --> errors that occur during numeric calculations
#       │         ├── UnicodeEncodeError --> errors that occur during numeric calculations
#       │         └── UnicodeTranslateError --> errors that occur during numeric calculations
#       └── Warning --> errors that occur during numeric calculations
#            ├── BytesWarning --> errors that occur during numeric calculations
#            ├── DeprecationWarning --> errors that occur during numeric calculations
#            ├── EncodingWarning --> errors that occur during numeric calculations
#            ├── FutureWarning --> errors that occur during numeric calculations
#            ├── ImportWarning --> errors that occur during numeric calculations
#            ├── PendingDeprecationWarning --> errors that occur during numeric calculations
#            ├── ResourceWarning --> errors that occur during numeric calculations
#            ├── RuntimeWarning --> errors that occur during numeric calculations
#            ├── SyntaxWarning --> errors that occur during numeric calculations
#            ├── UnicodeWarning --> errors that occur during numeric calculations
#            └── UserWarning --> errors that occur during numeric calculations

a = int(input("Enter a number between 5 and 9 : "))
if (a < 5 or a > 9):
    raise ValueError("Invalid input !")
