f=open("lol.txt","w")
f.write("today is \n  a sunny day")
f.close()
f1=open("lol.txt","r+")
f1.write("hello")
t=(f1.readlines())
c=0
for i in range(len(t)):
    if t[i][0].upper()=="h":
        c=c+1
print("no. of lines are", c)
f1.close()


