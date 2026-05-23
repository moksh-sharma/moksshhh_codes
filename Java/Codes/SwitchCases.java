
import java.util.Scanner;

public class SwitchCases {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println("Enter age : ");
        int age = sc.nextInt();

        switch (age) {
            case 18:
                System.out.println("You are going to be adult !");
                break;
            case 23:
                System.out.println("You are going to join a job !");
                break;
            case 60:
                System.out.println("You are going to be retired !");
                break;
            default:
                System.out.println("Enjoy your Life !");

        }
        System.out.println("Thanks for using my Java code !!!");
        sc.close();
    }

}
