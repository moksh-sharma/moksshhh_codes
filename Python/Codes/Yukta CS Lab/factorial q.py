def fact(p):
    f=1
    for i in range(1, 1+f):
        f=f*i
        return f


s=0
for j in range(1,8+1):
    s=s+ 1/fact(j)
    print (s)

