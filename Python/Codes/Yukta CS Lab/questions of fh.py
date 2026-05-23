def count_lines():
    fr=open("lol.txt","r")
    line=fr.readlines()
    c=0
    for wd in line:
        if wd[0]=="A" or wd[0]=="a":
            c=c+1
    print("total no. of lines are:", c)
    fr.close()
count_lines()
