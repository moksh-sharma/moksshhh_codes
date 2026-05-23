
class MyThread1 extends Thread {
    @Override
    public void run() {
        int i = 0;
        while (i < 4) {
            System.out.println("My cooking Thread is running !!!");
            System.out.println("I am happy!");
            i++;
        }
    }
}

class MyThread2 extends Thread {
    @Override
    public void run() {
        int i = 0;
        while (i < 4) {
            System.out.println("Thread 2 for chatting with her !!!");
            System.out.println("I am sad!");
            i++;
        }
    }
}

class MyThr extends Thread {
    public MyThr(String name) {
        super(name);
    }

    public void run() {
        int i = 34;
        System.out.println("Thank you");
        // while(true){
        // System.out.println("I am a thread");
        // }
    }
}

public class Threading {
    public static void main(String[] args) {
        MyThread1 t1 = new MyThread1();
        MyThread2 t2 = new MyThread2();
        t1.start();
        t2.start();

        MyThr t3 = new MyThr("Moksh 1");
        MyThr t4 = new MyThr("Moksh 2");
        t3.start();
        t4.start();
        System.out.println("The id of the thread t is " + t3.threadId());
        System.out.println("The name of the thread t is " + t3.getName());
        System.out.println("The id of the thread t is " + t4.threadId());
        System.out.println("The name of the thread t is " + t4.getName());

    }
}
