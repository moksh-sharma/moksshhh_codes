
class A {
    public int a;

    public int mokhs() {
        return 4;
    }

    public void meth2() {
        System.out.println("I am Mehtod 2 of class A");
    }
}

class B extends A {

    // Method Overriding by making method of same name and same parameters but in
    // different classes.
    @Override
    public void meth2() {
        System.out.println("I am Mehtod 2 of class B");
    }

    public void meth3() {
        System.out.println("I am Mehtod 3 of class B");
    }

}

public class Method_Overriding {

    public static void main(String[] args) {

        A a = new A();
        a.meth2();

        B b = new B();
        b.meth2();
        b.meth3();
        System.out.println(b.mokhs());

    }
}