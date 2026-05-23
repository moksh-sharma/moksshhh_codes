
class MyMainEmployee {
    private int id;
    private String name;
    private int salary;

    // Constructor -->
    public MyMainEmployee() {
        id = 0;
        name = "Moksh 0";
        salary = 10000;
    }

    // Constructor overloading -->
    public MyMainEmployee(String myname) {
        id = 1;
        name = myname;
        salary = 10000;
    }

    public MyMainEmployee(int myid, String myname) {
        id = myid;
        name = myname;
        salary = 10000;
    }

    public MyMainEmployee(int myid, String myname, int mysalary) {
        id = myid;
        name = myname;
        salary = mysalary;
    }

    // Methods -->
    public String getName() {
        return name;
    }

    public void setName(String n) {
        name = n;
    }

    public void setId(int i) {
        id = i;
    }

    public int getId() {
        return id;
    }

    public void setSalary(int s) {
        salary = s;
    }

    public int getSalary() {
        return salary;
    }

}

public class Constructers {

    public static void main(String[] args) {

        MyMainEmployee moksh = new MyMainEmployee();
        MyMainEmployee moksh1 = new MyMainEmployee("Moksh 1");
        MyMainEmployee moksh2 = new MyMainEmployee(2, "Moksh 2");
        MyMainEmployee moksh3 = new MyMainEmployee(2, "Moksh 2", 20000);
        System.out.println(moksh.getId() + " : " + moksh.getName() + " : " + moksh.getSalary());
        System.out.println(moksh1.getId() + " : " + moksh1.getName() + " : " + moksh1.getSalary());
        System.out.println(moksh2.getId() + " : " + moksh2.getName() + " : " + moksh2.getSalary());
        System.out.println(moksh3.getId() + " : " + moksh3.getName() + " : " + moksh3.getSalary());
    }
}