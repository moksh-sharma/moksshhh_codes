
# what are sets? -->
# sets are unordered collection of unique elements
# sets are mutable
# sets are unindexed
# sets are written in curly brackets

# built in functions in sets

# add --> add an element to a set
s = {1, 2, 3, 4, 5}
s.add(6)
print(s)

# clear --> clear all the elements in a set
s.clear()
print(s)

# copy --> copy a set
s = {1, 2, 3, 4, 5}
s1 = s.copy()
print(s1)

# difference --> difference between two sets
s = {1, 2, 3, 4, 5}
s1 = {4, 5, 6, 7, 8}
s2 = s.difference(s1)
print(s2)

# difference_update --> update the difference between two sets
s = {1, 2, 3, 4, 5}
s1 = {4, 5, 6, 7, 8}
s.difference_update(s1)
print(s)

# discard --> remove an element from a set
s = {1, 2, 3, 4, 5}
s.discard(5)
print(s)

# intersection --> intersection of two sets
s = {1, 2, 3, 4, 5}
s1 = {4, 5, 6, 7, 8}
s2 = s.intersection(s1)
print(s2)

# intersection_update --> update the intersection of two sets
s = {1, 2, 3, 4, 5}
s1 = {4, 5, 6, 7, 8}
s.intersection_update(s1)
print(s)

# isdisjoint --> check if two sets are disjoint
s = {1, 2, 3, 4, 5}
s1 = {4, 5, 6, 7, 8}
s2 = s.isdisjoint(s1)
print(s2)

# issubset --> check if a set is a subset of another set
s = {1, 2, 3, 4, 5}
s1 = {4, 5}
s2 = s1.issubset(s)
print(s2)

# issuperset --> check if a set is a superset of another set
s = {1, 2, 3, 4, 5}
s1 = {4, 5}
s2 = s.issuperset(s1)
print(s2)

# pop --> remove an element from a set
s = {1, 2, 3, 4, 5}
s.pop()
print(s)

# remove --> remove an element from a set
s = {1, 2, 3, 4, 5}
s.remove(5)
print(s)

# symmetric_difference --> symmetric difference between two sets
s = {1, 2, 3, 4, 5}
s1 = {4, 5, 6, 7, 8}
s2 = s.symmetric_difference(s1)
print(s2)

# symmetric_difference_update --> update the symmetric difference between two sets
s = {1, 2, 3, 4, 5}
s1 = {4, 5, 6, 7, 8}
s.symmetric_difference_update(s1)
print(s)

# union --> union of two sets
s = {1, 2, 3, 4, 5}
s1 = {4, 5, 6, 7, 8}
s2 = s.union(s1)
print(s2)

# update --> update the union of two sets
s = {1, 2, 3, 4, 5}
s1 = {4, 5, 6, 7, 8}
s.update(s1)
print(s)
