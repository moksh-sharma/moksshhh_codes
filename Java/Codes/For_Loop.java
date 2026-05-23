
import java.util.Scanner;

public class For_Loop {
    public static void main(String[] args) {
        for (int i = 0; i <= 10; i++) {
            if (i % 2 == 0) { // code to print even numbers till 10
                System.out.println(i);
            }
        }
        // print n natural numbers in reverse order
        Scanner sc = new Scanner(System.in);
        System.out.println("Enter 'n' : ");
        int a = sc.nextInt();
        for (int i = a; i >= 1; i--) {
            System.out.println(i);

        }
        // print factorial of a number
        System.out.println("Enter range : ");
        int n = sc.nextInt();
        int fact = 1;
        for (int i = 1; i <= n; i++) {
            if (n == 0) {
                fact = 1;
            } else {
                fact = fact * i;
            }

        }
        System.out.println("The factorial of number " + n + " is : " + fact);

        /*
         * *****
         ** ****
         *** ***
         **** **
         ***** *
         */

        System.out.println("Enter range : ");
        int a1 = sc.nextInt();
        int b = a1;
        for (int i = 1; i <= a1; i++) {
            System.out.println(String.valueOf("*").repeat(i) + " " + String.valueOf("*").repeat(b));
            b = b - 1;

        }
        //  *
        // ***
        //*****
        System.out.print("Enter the number of rows : ");
        int n = sc.nextInt();
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n - i - 1; j++) {
                System.out.print(" ");
            }
            for (int j = 0; j < 2 * i + 1; j++) {
                System.out.print("*");
            }
            System.out.println();
        sc.close();
    }
}
