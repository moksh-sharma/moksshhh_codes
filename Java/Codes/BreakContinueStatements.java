
public class BreakContinueStatements {
    public static void main(String[] args) {
        // Break -->
        for (int i = 0; i < 5; i++) {
            System.out.println(i);
            if (i == 2) {
                System.out.println("Ending the loop !!!");
                break;
            }
        }
        // Continue -->
        for (int i = 0; i < 5; i++) {
            if (i == 2) {
                System.out.println("Ending the loop !");
                continue; // Lines below will not be executed and the loop will move to the next
                          // iteration.
            }
            System.out.println(i);
            System.out.println("Java is great !!!");
        }
    }
}
