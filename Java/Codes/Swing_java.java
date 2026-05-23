import javax.swing.*; // Import the Swing classes
import javax.swing.event.ListSelectionEvent; // Import the ListSelectionEvent class
import javax.swing.event.ListSelectionListener; // Import the ListSelectionListener class
import java.awt.*; // Import the AWT classes
import java.awt.event.ActionEvent; // Import the ActionEvent class
import java.awt.event.ActionListener; // Import the ActionListener class

public class Swing_java {
    public static void main(String[] args) {
        // Create a JFrame (window)
        JFrame frame = new JFrame("Swing Example"); // Title of the window
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE); // Close the window when the user clicks the close button
        frame.setSize(400, 300); // Set the size of the window

        // Create a JPanel (container)
        JPanel panel = new JPanel(); // Create a panel
        panel.setLayout(new BorderLayout()); // Set the layout of the panel

        // Create a JTextField (text field)
        JTextField textField = new JTextField(); // Create a text field
        panel.add(textField, BorderLayout.NORTH); // Add the text field to the panel

        // Create a JList (list) and add some items
        DefaultListModel<String> listModel = new DefaultListModel<>(); // Create a list model
        listModel.addElement("Item 1"); // Add items to the list model
        listModel.addElement("Item 2"); // Add items to the list model
        listModel.addElement("Item 3"); // Add items to the list model
        JList<String> list = new JList<>(listModel); // Create a list
        panel.add(new JScrollPane(list), BorderLayout.CENTER); // Add the list to the panel

        // Create a ListSelectionListener to respond to item selection
        list.addListSelectionListener(new ListSelectionListener() { // Add a list selection listener
            @Override
            public void valueChanged(ListSelectionEvent e) { // Handle the list selection event
                if (!e.getValueIsAdjusting()) { // Check if the value is not adjusting
                    String selectedItem = list.getSelectedValue(); // Get the selected item
                    textField.setText(selectedItem); // Set the text field to the selected item
                }
            }
        });

        // Create a JButton (button)
        JButton button = new JButton("Click Me!"); // Create a button
        panel.add(button, BorderLayout.SOUTH); // Add the button to the panel

        // Create an ActionListener for the button
        button.addActionListener(new ActionListener() { // Add an action listener
            @Override
            public void actionPerformed(ActionEvent e) { // Handle the action event
                String text = textField.getText(); // Get the text from the text field
                listModel.addElement(text); // Add the text to the list model
            }
        });

        // Add the panel to the frame and display the window
        frame.add(panel); // Add the panel to the frame
        frame.setVisible(true); // Display the window
    }
}
