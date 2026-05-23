
class Base {
    public int x;

    public int getX() {
        return x;
    }

    public void setX(int x) {
        System.out.println("I am in base and setting x now");
        this.x = x; // refering to 'x' variable of base class.
    }

    public void printMe() {
        System.out.println("I am a constructor");
    }
}

// child class Derived made from Base --> (INHERITANCE) -->
class Derived extends Base {
    public int y;

    public int getY() {
        return y;
    }

    public void setY(int y) {
        this.y = y; // refering to 'y' variable of derived class.
    }
}

// Constructors with Inheritance -->
class base1 {
    // constructor for base1 class -->
    base1() {
        System.out.println("I am a Constructor !!!");
    }

    base1(int x) {
        System.out.println("I am an overloaded constructor with value of 'x' as : " + x);
    }
}

class derived1 extends base1 {
    // constructor fo derived1 class -->
    derived1() {
        System.out.println("I am a derived class constructor !!!");
    }

    derived1(int x, int y) {
        super(x);
        System.out.println("I am an overloaded constructor with value of 'y' as : " + y);
    }
}

class derived2 extends derived1 {
    derived2() {
        System.out.println("I am a child of derived constructors !!!");
    }

    derived2(int x, int y, int z) {
        super(x, y);
        System.out.println("I am an overloaded constructor with value of 'z' as : " + z);
    }

}

public class Inheritance {
    public static void main(String[] args) {
        // Creating an Object of base class
        Base b = new Base();
        b.setX(4);
        System.out.println("Value of 'x' is : " + b.getX());

        // Creating an object of derived class
        Derived d = new Derived();
        d.setY(43);
        System.out.println("Value of 'y' is : " + d.getY());

        // Creating object for base1 class -->
        base1 b1 = new base1();

        // Creating object for derived1 class -->
        derived1 d1 = new derived1(1, 2);

        // Creating object for derived2 class -->
        derived2 d2 = new derived2(1, 2, 3);
    }
}
