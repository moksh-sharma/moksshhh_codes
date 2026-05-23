import scipy.stats as stats

# Given data
population_mean = 5000
sample_mean = 5200
population_std_dev = 800
sample_size = 100
significance_level = 0.05

# Calculate the Z-score
z_score = (sample_mean - population_mean) / \
    (population_std_dev / (sample_size ** 0.5))

# Critical Z value for one-tailed test at 5% significance level
critical_z = stats.norm.ppf(1 - significance_level)

# Decision
if z_score > critical_z:
    print("Reject the null hypothesis: The mean number of concurrent users has increased.")
else:
    print("Fail to reject the null hypothesis: No significant increase in the mean number of concurrent users.")

print(f"Calculated Z-score: {z_score:.2f}")
print(f"Critical Z-score for 5% significance level: {critical_z:.2f}")
