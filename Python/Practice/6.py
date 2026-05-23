from scipy.stats import hypergeom
N = 10  # total bulbs
K = 4   # number of fused bulbs
n = 3   # bulbs drawn
fused_bulbs_prob = [hypergeom.pmf(k, N, K, n) for k in range(4)]
print("Problem 1: Fused Bulbs Probability Distribution:", fused_bulbs_prob)

print("Moksh Sharma")
print("E23CSEU0381")
print("Batch - 13")
