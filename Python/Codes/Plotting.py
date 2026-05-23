import matplotlib.pyplot as plt
import seaborn as sns
import pandas as pd
import numpy as np

# Sample data
x = [1, 2, 3, 4, 5]
y = [10, 12, 8, 14, 16]
categories = ['A', 'B', 'C', 'D']
values = [5, 7, 3, 8]
data = np.random.randn(1000)
x_rand = np.random.rand(50)
y_rand = np.random.rand(50)
tips = sns.load_dataset("tips")

# Set style
sns.set(style="whitegrid")

# Line Plot
plt.figure(figsize=(6, 4))
plt.plot(x, y, marker='o')
plt.title('Line Plot (Matplotlib)')
plt.xlabel('X-axis')
plt.ylabel('Y-axis')
plt.grid(True)
plt.show()

# Line Plot (Seaborn)
df_line = pd.DataFrame({'x': x, 'y': y})
sns.lineplot(data=df_line, x='x', y='y', marker='o')
plt.title('Line Plot (Seaborn)')
plt.show()

# Bar Plot (Matplotlib)
plt.bar(categories, values)
plt.title('Bar Plot (Matplotlib)')
plt.show()

# Bar Plot (Seaborn)
df_bar = pd.DataFrame({'Category': categories, 'Values': values})
sns.barplot(data=df_bar, x='Category', y='Values')
plt.title('Bar Plot (Seaborn)')
plt.show()

# Histogram (Matplotlib)
plt.hist(data, bins=30, color='skyblue', edgecolor='black')
plt.title('Histogram (Matplotlib)')
plt.show()

# Histogram (Seaborn)
sns.histplot(data, bins=30, kde=True)
plt.title('Histogram (Seaborn)')
plt.show()

# Scatter Plot (Matplotlib)
plt.scatter(x_rand, y_rand, color='red')
plt.title('Scatter Plot (Matplotlib)')
plt.show()

# Scatter Plot (Seaborn)
df_scatter = pd.DataFrame({'x': x_rand, 'y': y_rand})
sns.scatterplot(data=df_scatter, x='x', y='y')
plt.title('Scatter Plot (Seaborn)')
plt.show()

# Box Plot (Seaborn)
sns.boxplot(x='day', y='total_bill', data=tips)
plt.title('Box Plot (Seaborn)')
plt.show()

# Box Plot (Matplotlib)
data_box = [tips[tips['day'] == day]['total_bill']
            for day in tips['day'].unique()]
plt.boxplot(data_box)
plt.xticks(ticks=range(
    1, len(tips['day'].unique()) + 1), labels=tips['day'].unique().tolist())
plt.title('Box Plot (Matplotlib)')
plt.show()
