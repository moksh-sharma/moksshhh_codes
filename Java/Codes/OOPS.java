
import java.util.Scanner;

//Creatign class square -->
class square {
    int side;

    public void getArea() {
        System.out.println("The area of square is : " + side * side);
    }

    public void getPerimeter() {
        System.out.println("The perimeter of square is : " + 4 * side);
    }
}

// Creating a class employee -->
class employee {
    int id;
    String name;
    int salary;

    public void printdetails() {
        System.out.println("My id is : " + id);
        System.out.println("My name is : " + name);
    }

    public void getsalary() {
        System.out.println("My salary is : " + salary);
    }

}

public class OOPS {

    public static void main(String[] args) {
        System.out.println("This is our custom class !!!");
        Scanner sc = new Scanner(System.in);

        // Creating new sqaure object -->
        square one = new square();

        // Setting attributes for one -->
        System.out.print("Enter the side of the square: ");
        one.side = sc.nextInt();

        // Printing attributes of one -->
        one.getArea();
        one.getPerimeter();

        // Creating new employee object -->
        employee moksh = new employee();
        employee kush = new employee();

        // Setting attributes for moksh-->
        moksh.id = 1;
        moksh.name = "Moksh";
        moksh.salary = 34000;

        // Setting attributes for kush-->
        kush.id = 2;
        kush.name = "Kushagra";
        kush.salary = 12000;

        // Printing the attributes -->
        moksh.printdetails();
        moksh.getsalary();
        kush.printdetails();
        kush.getsalary();

        sc.close();
    }
}
