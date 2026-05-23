import scipy.stats as stats

# Given data
mean_income = 900
std_dev_income = 200
percentile = 0.03

# Find the Z-score for the 3rd percentile
z_score = stats.norm.ppf(percentile)

# Calculate the income threshold
income_threshold = mean_income + (z_score * std_dev_income)

print(f"The income threshold for the poorest 3% is approximately: {
      income_threshold:.2f} coins")
