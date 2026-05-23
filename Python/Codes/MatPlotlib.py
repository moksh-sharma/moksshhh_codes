import numpy as np
import matplotlib.pyplot as plt

# Data for plots
# Generate 100 equally spaced points between 0 and 10
x = np.linspace(0, 10, 100)
y1 = np.sin(x)  # Sine wave values
y2 = np.cos(x)  # Cosine wave values
categories = ['A', 'B', 'C', 'D']  # Categories for bar plot
values = [23, 45, 56, 78]  # Values for bar plot

# Create a figure with 2x2 subplots
# 2 rows, 2 columns, figure size 10x8
fig, axes = plt.subplots(2, 2, figsize=(10, 8))

# 1. Line Plot
axes[0, 0].plot(x, y1, label='Sine Wave', color='blue')  # Plot sine wave
axes[0, 0].plot(x, y2, label='Cosine Wave', color='red')  # Plot cosine wave
axes[0, 0].set_title('Line Plot')  # Add title to the subplot
axes[0, 0].set_xlabel('X-axis')  # Label for x-axis
axes[0, 0].set_ylabel('Y-axis')  # Label for y-axis
axes[0, 0].legend()  # Add legend to distinguish sine and cosine
axes[0, 0].grid(True)  # Add grid for better visualization

# 2. Scatter Plot
axes[0, 1].scatter(x, y1, color='green', alpha=0.6,
                   label='Sine Points')  # Sine scatter points
axes[0, 1].scatter(x, y2, color='purple', alpha=0.6,
                   label='Cosine Points')  # Cosine scatter points
axes[0, 1].set_title('Scatter Plot')  # Title for the scatter plot
axes[0, 1].set_xlabel('X-axis')  # Label for x-axis
axes[0, 1].set_ylabel('Y-axis')  # Label for y-axis
axes[0, 1].legend()  # Add legend for scatter points
axes[0, 1].grid(True)  # Add grid for better visualization

# 3. Bar Plot
axes[1, 0].bar(categories, values, color='orange',
               edgecolor='black', alpha=0.7)  # Bar plot
axes[1, 0].set_title('Bar Plot')  # Title for bar plot
axes[1, 0].set_xlabel('Categories')  # Label for x-axis
axes[1, 0].set_ylabel('Values')  # Label for y-axis

# 4. Histogram
# Generate random data (mean=50, std=10)
data = np.random.normal(loc=50, scale=10, size=1000)
axes[1, 1].hist(data, bins=20, color='skyblue',
                edgecolor='black', alpha=0.7)  # Create histogram
axes[1, 1].set_title('Histogram')  # Title for histogram
axes[1, 1].set_xlabel('Value')  # Label for x-axis
axes[1, 1].set_ylabel('Frequency')  # Label for y-axis

# Add a suptitle for the entire figure
fig.suptitle('Matplotlib Function Demonstration',
             fontsize=16)  # Overall title for the figure

# Adjust layout to prevent overlapping of subplots
# Adjust layout with reserved space for suptitle
plt.tight_layout(rect=(0, 0, 1, 0.95))

# Save the figure as an image file
plt.savefig('matplotlib_demo.png')  # Save the figure as a PNG file

# Display the plots
plt.show()  # Render the figure on the screen
