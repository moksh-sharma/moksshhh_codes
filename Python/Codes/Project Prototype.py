import time
import turtle


def draw_clock(pen):
    # Clear the previous clock hands
    pen.clear()

    # Draw the clock circle
    pen.up()
    pen.goto(0, 210)
    pen.setheading(180)
    pen.color("green")
    pen.pendown()
    pen.circle(210)

    # Draw the clock ticks
    pen.penup()
    pen.goto(0, 0)
    pen.setheading(60)  # Start at 60 degrees (for aesthetics)
    for _ in range(12):
        pen.forward(190)
        pen.pendown()
        pen.forward(20)
        pen.penup()
        pen.goto(0, 0)
        pen.right(30)

    # Get current time
    current_time = time.localtime()
    h = current_time.tm_hour % 12
    m = current_time.tm_min
    s = current_time.tm_sec

    # Draw clock hands
    draw_hand(pen, h * 30 + m * 0.5, 80, "white")
    draw_hand(pen, m * 6, 150, "blue")
    draw_hand(pen, s * 6, 110, "red")


def draw_hand(pen, angle, length, color):
    pen.penup()
    pen.goto(0, 0)
    pen.color(color)
    pen.setheading(90 - angle)
    pen.pendown()
    pen.forward(length)


def main():
    wn = turtle.Screen()
    wn.bgcolor("black")
    wn.setup(width=600, height=600)
    wn.title("Analog Clock")
    wn.tracer(0)
    pen = turtle.Turtle()
    pen.hideturtle()
    pen.speed(0)
    pen.pensize(3)

    while True:
        draw_clock(pen)
        wn.update()
        time.sleep(1)


if __name__ == "__main__":
    main()
