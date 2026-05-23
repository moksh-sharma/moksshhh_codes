import java.util.*;
import java.io.*;

public class File_Handling {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        boolean continueExecution = true;

        while (continueExecution) {
            System.out.println();
            System.out.println("'1' --> Create a new file");
            System.out.println("'2' --> Read from a file");
            System.out.println("'3' --> Write to a file");
            System.out.println("'4' --> Delete a file");
            System.out.println("'5' --> Exit");
            System.out.println();
            System.out.print("Choose an option : ");

            try {
                int choice = sc.nextInt();
                System.out.println();
                sc.nextLine(); // to clear the input buffer after integer input

                switch (choice) {
                    case 1:
                        System.out.println("YOU ARE CREATING A NEW FILE !!!");
                        createFile(sc);
                        break;
                    case 3:
                        System.out.println("YOU ARE WRITING TO A FILE !!!");
                        writeFile(sc);
                        break;
                    case 2:
                        System.out.println("YOU ARE READING A FILE !!!");
                        readFile(sc);
                        break;
                    case 4:
                        System.out.println("YOU ARE DELETING A FILE !!!");
                        deleteFile(sc);
                        break;
                    case 5:
                        System.out.println("BYE BYE !!!");
                        continueExecution = false;
                        break;
                    default:
                        System.out.println("Invalid choice! Please enter a valid option.");
                        break;
                }
            } catch (InputMismatchException e) {
                System.out.println("Invalid choice! Please enter a valid option.");
                sc.nextLine(); // to clear the input buffer after taking integer input above.
            }

        }

        sc.close();
    }

    public static void createFile(Scanner sc) {
        System.out.print("Enter name of text file : ");
        String fname = sc.nextLine();
        fname = fname + ".txt";

        File myfile = new File(fname);

        try {
            myfile.createNewFile();
            System.out.println(myfile.getName() + " is created !!!");
        } catch (IOException e) {
            System.out.println("Unable to create File !!!");
            e.printStackTrace();
        }
    }

    public static void writeFile(Scanner sc) {
        System.out.print("Enter name of text file to write : ");
        String fname = sc.nextLine();
        fname = fname + ".txt";

        System.out.print("Enter text to write in file : ");
        String content = sc.nextLine();

        try {
            FileWriter fileWriter = new FileWriter(fname);
            fileWriter.write(content);
            fileWriter.close();
            System.out.println("Text written to " + fname + " successfully!");
        } catch (IOException e) {
            e.printStackTrace();
        }
    }

    public static void readFile(Scanner sc) {
        System.out.print("Enter name of text file to read : ");
        String fname = sc.nextLine();
        fname = fname + ".txt";

        try {
            File fileToRead = new File(fname);
            Scanner fileReader = new Scanner(fileToRead);
            while (fileReader.hasNextLine()) {
                String line = fileReader.nextLine();
                System.out.println(line);
            }
            fileReader.close();
        } catch (FileNotFoundException e) {
            e.printStackTrace();
        }
    }

    public static void deleteFile(Scanner sc) {
        System.out.print("Enter name of text file to delete : ");
        String fname = sc.nextLine();
        fname = fname + ".txt";

        File fileToDelete = new File(fname);

        if (fileToDelete.delete()) {
            System.out.println(fname + " is deleted !!!");
        } else {
            System.out.println("Some error occurred while deleting the file !!!");
        }
    }
}
