/**
 * Practice_2
 */

class sd implements rnn {
    private Thread t;
    private String threadName;

    sd(String name) {
        this.threadName = name;

    }

    public void run() {
        while (true) {
            System.out.println(threadName);
        }
    }

    public void start() {
        if (t == null) {
            t = new Thread(this, threadName);
            t.start();
        }
    }
}

public class Practice_2 {

    public static void main(String[] args) {

        sd t1 = new sd("A");
        t1.start();
        sd t2 = new sd("B");
        t2.start();

    }
}