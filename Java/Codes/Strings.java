
public class Strings {
    public static void main(String[] args) {
        String name = "Moksh";
        System.out.println(name); // prints name variable
        int value = name.length();
        System.out.println(value); // prints length of name variable
        String lString = name.toLowerCase();
        System.out.println(lString); // prints name variable in lower case
        String ustring = name.toUpperCase();
        System.out.println(ustring); // prints name variable in upper case
        String nontrimmedstring = "    Moksh    ";
        System.out.println(nontrimmedstring); // prints nontrimmedstring variable
        System.out.println(nontrimmedstring.trim()); // prints nontrimmedstring variable after trimming
        System.out.println(name.substring(3)); // prints name variable from index 3
        System.out.println(name.substring(1, 5)); // prints name variable from index 1 to 5
        System.out.println(name.replace('m', 'o')); // replaces m with o in name variable
        System.out.println(name.replace('s', 'k')); // replaces s with k in name variable
        System.out.println(name.startsWith("Mok")); // checks if name variable starts with Mok
        System.out.println(name.endsWith("Mok")); // checks if name variable ends with Mok
        System.out.println(name.charAt(2)); // prints character at index 2 in name variable
        System.out.println(name.indexOf("ok")); // prints index of ok in name variable
        String name2 = "_moksshhh_"; // prints index of ok in name variable
        System.out.println(name2.indexOf("h", 6)); // prints index of h in name2 variable from index 6
        System.out.println(name.equals("name2")); // checks if name variable is equal to name2 variable
        String name3 = "MOKSH";
        System.out.println(name.equalsIgnoreCase(name3)); // checks if name variable is equal to name3 variable ignoring
                                                          // case
    }
}
