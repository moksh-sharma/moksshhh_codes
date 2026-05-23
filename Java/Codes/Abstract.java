
abstract class parent2 {
    public parent2() {
        System.out.println("Mai parent2 ka contructor hu !!!");

    }

    public void sayhello() {
        System.out.println("Hellu !!!");
    }

    abstract public void greet();

    abstract public void greet2();
}

class child2 extends parent2 {
    @Override
    public void greet() {
        System.out.println("Gud Morning !!!");
    }

    public void greet2() {
        System.out.println("Gud Aftrenoon !!!");
    }

}

public class Abstract {

    public static void main(String[] args) {
        child2 c = new child2();
        child2 c1 = new child2();

    }
}