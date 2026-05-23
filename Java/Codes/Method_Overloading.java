
public class Method_Overloading {
    // Method without any parameter -->
    static void one() {
        System.out.println("Good Morning Bro !");
    }

    // Method with same name as above with a parameter -->
    static void one(int a) {
        System.out.println("Good Morning " + a + " Bro !");
    }

    // Method with same name as above with two parameters -->
    static void one(int a, int b) {
        System.out.println("Good Morning " + a + " Bro !");
        System.out.println("Good Morning " + b + " Bro !");
    }

    public static void main(String[] args) {
        one();
        one(1000);
        one(2000, 3000);
    }
}
