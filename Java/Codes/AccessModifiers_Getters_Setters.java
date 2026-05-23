
class MyEmployee {
    private int id;
    private String name;

    public String getName() {
        return name;
    }

    public void setName(String n) {
        name = n;
    }

    public void setId(int i) {
        id = i;
    }

    public int getId() {
        return id;
    }
}

public class AccessModifiers_Getters_Setters {
    public static void main(String[] args) {
        MyEmployee moksh = new MyEmployee();
        // moksh.id = 45;
        // moksh.name = "Moksh"; // throws an error due to private access modifier
        moksh.setName("Moksh");
        System.out.println(moksh.getName());
        moksh.setId(45);
        System.out.println(moksh.getId());
    }

}
