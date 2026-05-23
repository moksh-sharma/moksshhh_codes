
public class Methods {

    // Method (or function) to add two numbers -->
    static int logic(int x, int y) {
        int z;
        if (x > y) {
            z = x + y;
        } else {
            z = (x + y) * 5;
        }
        return z;
    }

    // Method to print joke -->
    static void telljoke() {
        System.out.println("You !!!");
    }

    // Method to change the value of a variable -->
    static void change(int a) {
        a = 98;
    }

    // Method to change an element of an array -->
    static void change2(int[] arr) {
        arr[0] = 0;
    }

    public static void main(String[] args) {
        // Calling logic method (or function) -->
        System.out.println(logic(2, 3));

        // calling telljoke method -->
        telljoke();
        // Changing an integer -->
        int x = 45;
        change(x);
        System.out.println("The value of x after running change is --> " + x);
        // Changing an element of an array -->
        int marks[] = { 1, 2, 3, 4, 5, 6, 7, 8, 9 };
        change2(marks);
        System.out.println("The value of array marks[0] after running change2 is --> " + marks[0]);
    }
}
