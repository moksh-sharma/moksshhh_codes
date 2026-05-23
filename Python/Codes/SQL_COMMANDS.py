import mysql.connector
import pickle 
mycon=mysql.connector.connect(host="localhost",user="root",password="1234",database="bank")
mycur=mycon.cursor()
mycur.execute('select * from hello ')
data=mycur.fetchall()
print(data)
