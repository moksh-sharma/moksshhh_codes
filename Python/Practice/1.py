import numpy as np
import scipy.stats as stats


# Given data
data = [23, 29, 31, 22, 25, 30, 28, 27, 32, 26]

# Parameters
confidence_level = 0.95
n = len(data)
mean = np.mean(data)
std_dev = np.std(data, ddof=1)  # Use ddof=1 for sample standard deviation

# Z-score for 95% confidence level
z_score = stats.norm.ppf(1 - (1 - confidence_level) / 2)

# Margin of error
margin_of_error = z_score * (std_dev / np.sqrt(n))

# Confidence interval
lower_bound = mean - margin_of_error
upper_bound = mean + margin_of_error

print(f"Confidence Interval: ({lower_bound:.2f}, {upper_bound:.2f})")
