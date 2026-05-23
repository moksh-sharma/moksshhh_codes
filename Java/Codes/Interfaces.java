
interface bicycle {
    int a = 45;

    void applybrake(int decrement);

    void speedup(int increment);
}

interface hornbicycle {
    void blowhornk3g();

    void blowhornmhn();
}

class avon implements bicycle, hornbicycle {
    void blowhorn() {
        System.out.println("Pee Pee Po Po");
    }

    public void applybrake(int decrement) {
        System.out.println("Appyling brake !!!");
    }

    public void speedup(int increment) {
        System.out.println("Speeding up !!!");
    }

    public void blowhornk3g() {
        System.out.println("Kabhi Khushi Kabhi Gham !!!");
    }

    public void blowhornmhn() {
        System.out.println("Main Hoon Na !!!");
    }

}

public class Interfaces {

    public static void main(String[] args) {
        avon c1 = new avon();
        c1.applybrake(1);

        // You can create properties initial Interfaces !!!
        System.out.println(c1.a);

        // You cannot modify the properties in Interfaces as they are final !!!

        // c1.a = 454;
        // System.out.println(c1.a);

        c1.blowhornk3g();
        c1.blowhornmhn();

    }
}
