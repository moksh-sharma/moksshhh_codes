import math
import tkinter as tk
import time
import requests

# Get the city name from the user
city = input("Enter city : ")


my_w = tk.Tk()  # Create instance of Tk class

# Create a canvas

width, height = 1800, 700  # Set the width and height of the window
c_width, c_height = width-5, height-5  # Set the width and height of the canvas
d = str(width)+"x"+str(height)  # Set the dimensions of the window
my_w.geometry(d)  # Set the dimensions of the window
my_w.title("")  # Set the title of the window
c1 = tk.Canvas(my_w, width=620, height=700)  # Create a canvas
# Place the canvas on the window
c1.grid(row=0, column=0, padx=5, pady=5, columnspan=3)
dial = c1.create_oval(10, 10, 600, 600, width=15,
                      outline='orange', fill='#FFFFFF')  # Create a dial
x, y = 305, 305  # Set the center of the dial
x1, y1, x2, y2 = x, y, x, 10  # Set the coordinates of the hour hand
center = c1.create_oval(x-8, y-8, x+8, y+8, fill='#c0c0c0')  # Create a center
r1 = 280  # Set the length of the hour hand
r2 = 210  # Set the length of the minute hand
rs = 210  # Set the length of the second hand
rm = 180  # Set the length of the minute hand
rh = 160  # Set the length of the hour hand
in_degree = 0  # Set the initial degree of the hour hand
# Set the initial degree of the second hand
in_degree_s = int(time.strftime('%S')) * 6
# Set the initial degree of the minute hand
in_degree_m = int(time.strftime('%M'))*6
# Set the initial degree of the hour hand
in_degree_h = int(time.strftime('%I')) * 30
if (in_degree_h == 360):  # If the hour is 12, set the degree to 0
    in_degree_h = 0  # Set the degree to 0
# Create an iterator for the hour numbers
h = iter(['12', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11'])

# Create the hour numbers and the lines

for i in range(0, 60):  # Create the hour numbers
    in_radian = math.radians(in_degree)  # Convert the degree to radian
    if (i % 5 == 0):  # If the degree is a multiple of 5, create a number
        ratio = 0.85  # Set the ratio of the number to the dial
        t1 = x+r2*math.sin(in_radian)  # Set the x coordinate of the number
        t2 = x-r2*math.cos(in_radian)  # Set the y coordinate of the number
        c1.create_text(t1, t2, fill='blue',
                       # Create the number on the dial
                       font="Wide 35 italic bold", text=next(h))
    else:  # If the degree is not a multiple of 5, create a line
        ratio = 0.9  # Set the ratio of the line to the dial

    x1 = x+ratio*r1*math.sin(in_radian)  # Set the x coordinate of the line
    y1 = y-ratio*r1*math.cos(in_radian)  # Set the y coordinate of the line
    x2 = x+r1*math.sin(in_radian)  # Set the x coordinate of the line
    y2 = y-r1*math.cos(in_radian)  # Set the y coordinate of the line
    c1.create_line(x1, y1, x2, y2, width=1)  # Create the line on the dial
    in_degree = in_degree+6  # Increase the degree by 6

# Create the second hand

in_radian = math.radians(in_degree_s)  # Convert the degree to radian
x2 = x+rs*math.sin(in_radian)  # Set the x coordinate of the second hand
y2 = y-rs*math.cos(in_radian)  # Set the y coordinate of the second hand
# Create the second hand on the dial
second = c1.create_line(x, y, x2, y2, fill='red', width=2)

# Function to move the second hand


def my_second():  # Function to move the second hand
    global in_degree_s, second  # Declare the global variables
    in_radian = math.radians(in_degree_s)  # Convert the degree to radian
    c1.delete(second)  # Delete the second hand
    x2 = x+rs*math.sin(in_radian)  # Set the x coordinate of the second hand
    y2 = y-rs*math.cos(in_radian)  # Set the y coordinate of the second hand
    # Create the second hand on the dial
    second = c1.create_line(x, y, x2, y2, arrow='last', fill='red', width=2)
    if (in_degree_s >= 360):  # If the degree is 360, set the degree to 0
        in_degree_s = 0  # Set the degree to 0
        my_minute()  # Call the function to move the minute hand
    in_degree_s = in_degree_s+6  # Increase the degree by 6
    c1.after(1000, my_second)  # Call the function after 1000 milliseconds

# Create the minute hand


in_radian = math.radians(in_degree_m)  # Convert the degree to radian
x2 = x+rm*math.sin(in_radian)  # Set the x coordinate of the minute hand
y2 = y-rm*math.cos(in_radian)  # Set the y coordinate of the minute hand
# Create the minute hand on the dial
minute = c1.create_line(x, y, x2, y2, arrow='last', width=5, fill='green')

# Function to move the minute hand


def my_minute():  # Function to move the minute hand
    global in_degree_m, minute  # Declare the global variables
    in_degree_m = in_degree_m+6  # Increase the degree by 6
    in_radian = math.radians(in_degree_m)  # Convert the degree to radian
    c1.delete(minute)  # Delete the minute hand
    x2 = x+rm*math.sin(in_radian)  # Set the x coordinate of the minute hand
    y2 = y-rm*math.cos(in_radian)  # Set the y coordinate of the minute hand
    # Create the minute hand on the dial
    minute = c1.create_line(x, y, x2, y2, arrow='last', width=5, fill='green')
    my_hour()  # Call the function to move the hour hand
    if (in_degree_m >= 360):  # If the degree is 360, set the degree to 0
        in_degree_m = 0  # Set the degree to 0

# Create the hour hand


# Set the initial degree of the hour hand
in_degree_h = in_degree_h+(in_degree_m*0.0833333)
in_radian = math.radians(in_degree_h)  # Convert the degree to radian
x2 = x+rh*math.sin(in_radian)  # Set the x coordinate of the hour hand
y2 = y-rh*math.cos(in_radian)  # Set the y coordinate of the hour hand
# Create the hour hand on the dial
hour = c1.create_line(x, y, x2, y2, arrow='last', width=10, fill='#a83e32')

# Function to move the hour hand


def my_hour():  # Function to move the hour hand
    global in_degree_h, hour  # Declare the global variables
    in_degree_h = in_degree_h+0.5  # Increase the degree by 0.5
    in_radian = math.radians(in_degree_h)  # Convert the degree to radian
    c1.delete(hour)  # Delete the hour hand
    x2 = x+rh*math.sin(in_radian)  # Set the x coordinate of the hour hand
    y2 = y-rh*math.cos(in_radian)  # Set the y coordinate of the hour hand
    # Create the hour hand on the dial
    hour = c1.create_line(x, y, x2, y2, arrow='last', width=10, fill='#a83e32')
    if (in_degree_h >= 360):  # If the degree is 360, set the degree to 0
        in_degree_h = 0  # Set the degree to 0


# Create a Label widget for the digital clock

digital_clock = tk.Label(my_w, text='Digital Clock', font=(
    # Create a Label widget for the digital clock
    'Times new roman', 50), fg='black')
digital_clock.grid(row=0, column=3)  # Place the Label widget on the window

# Function to update the digital clock


def update_digital_clock():  # Function to update the digital clock
    current_time = time.strftime('%I:%M:%S %p')  # Get the current time
    digital_clock.config(text=current_time)  # Update the digital clock
    my_w.after(1000, update_digital_clock)  # update every second

# Create a Label widget for the weather forecast


weather_label = tk.Label(my_w, text='Weather Forecast', font=(
    # Create a Label widget for the weather forecast
    'Times new roman', 20), fg='black')
weather_label.grid(row=0, column=6)  # Place the Label widget on the window

# Function to fetch and display the weather forecast.


def update_weather():  # Function to fetch and display the weather forecast.
    api_key = 'c350662d36b1fe548d4704cd2fe84548'  # API key
    global city  # Declare the global variable
    # URL to fetch the weather forecast
    url = f'http://api.openweathermap.org/data/2.5/weather?q={
        city}&appid={api_key}&units=metric'

    try:  # Try to fetch the weather forecast
        response = requests.get(url)  # Get the response
        data = response.json()  # Convert the response to JSON format

        if data['cod'] == 200:  # If the response is OK
            # Get the weather description
            weather_description = data['weather'][0]['description']
            temperature = data['main']['temp']  # Get the temperature
            humidity = data['main']['humidity']  # Get the humidity
            wind_speed = data['wind']['speed']  # Get the wind speed

            # Create the weather information
            weather_info = f'{weather_description.capitalize()}\nTemperature: {
                temperature}°C\nHumidity: {humidity}%\nWind Speed: {wind_speed} m/s'
            # Update the weather forecast
            weather_label.config(text=weather_info)
        else:  # If the response is not OK
            # Display a message
            weather_label.config(text='Weather data not available')
    except Exception as e:  # If an exception occurs
        print(e)  # Print the exception
        # Display a message
        weather_label.config(text='Weather data not available')

    # Update the weather forecast every 10 minutes
    my_w.after(600000, update_weather)


update_digital_clock()  # Call the function to update the digital clock

# Call the function to fetch and display the weather forecast.
update_weather()

my_second()  # Call the function to move the second hand

my_w.mainloop()  # Execute the main event handler
