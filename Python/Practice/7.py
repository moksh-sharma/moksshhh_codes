import matplotlib.pyplot as plt
import seaborn as sns
import pandas as pd

# Sample dataset
data = {
    'Math': [88, 92, 80, 89, 100, 95, 78, 85],
    'Science': [90, 85, 88, 95, 92, 96, 70, 88],
    'English': [78, 82, 85, 87, 90, 86, 80, 83],
    'Grade': ['A', 'B', 'B', 'A', 'A', 'A', 'C', 'B']
}

df = pd.DataFrame(data)
print(df)


sns.pairplot(df, hue="Grade", diag_kind="hist")
plt.show()
