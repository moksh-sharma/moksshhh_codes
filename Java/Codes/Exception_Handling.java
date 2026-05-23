import java.util.Scanner;

public class Exception_Handling {

    public static void main(String[] args) {
        int[] marks = new int[3];
        marks[0] = 7;
        marks[1] = 56;
        marks[2] = 6;
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter the array index : ");
        int ind = sc.nextInt();
        System.out.println("The value at array index " + ind + " is : " + marks[ind]);
        System.out.println("The value of array-value/number is : " + marks[ind] / ind);
        try {
            System.out.println("The value of array-value/number is : " + marks[ind] / ind);
        } catch (ArithmeticException e) {
            System.out.println("ArithmeticException occured!");
            System.out.println(e);
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("ArrayIndexOutOfBoundsException occured!");
            System.out.println(e);
        } catch (Exception e) {
            System.out.println("Some other Exception Occurred !!!");
            System.out.println(e);
        }
        sc.close();
    }
}