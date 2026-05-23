class person:
    name = "Moksh"
    occupation = "Student"
    networth = 0

    def info(self):
        print(f"{self.name} is a {self.occupation}")


a = person()
a.name = "Moksh Sharma"
a.occupation = "student at BU"


a.info()
