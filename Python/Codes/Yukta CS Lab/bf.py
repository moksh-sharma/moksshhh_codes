import pickle
l=[]
i=0
while True:
    a=input("enter name")
    b=int(input("enter marks"))
    s=[a,b]
    l.append(s)
    i=i+1
    if (i==5):
        break
print(l)
f=open("lol.txt","wb")
pickle.dump(l,f)
f.close()

f=open("lol.txt","rb")
p=pickle.load(f)
print(p)
f.close()
