import turtle
from turtle import *

turtle.title("rainbow spiral")
speed(0)
bgcolor("white")
r,g,b=255,0,0
turtle.hideturtle()

for i in range(255*2):
    colormode(255)
    if i<255//3:
        g+=3
    elif i<255*2//3:
        r-=3
    elif i<255:
        b+=3
    elif i<255*4//3:
        g-=3
    elif i<255*5//3:
        r+=3
    else:
        b-=3
    fd(100+i)
    lt(500)
    pencolor(r,g,b)
