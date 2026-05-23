
import java.util.Scanner;

public class Conditionals {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println("Enter Age : ");
        int age = sc.nextInt();
        boolean condition = age > 18;
        if (condition) {
            System.out.println("Yes boy you can Drive!");
        } else {
            System.out.println("No boy you cannot Drive!");
        }

        int age2 = sc.nextInt();
        if (age2 > 56) {
            System.out.println("You are experienced !");

        } else if (age2 > 46) {
            System.out.println("You ar esemi-experienced !");

        } else if (age2 > 36) {
            System.out.println("You are semi-semi-experienced !");

        } else {
            System.out.println("You are not experienced !");

        }
        sc.close();
    }

}
