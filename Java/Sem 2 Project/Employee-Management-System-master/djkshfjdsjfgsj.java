import javax.swing.*;
import java.awt.event.*;
import java.io.*;

public class  extends JFrame implements ActionListener {

    private JButton addEmployeeButton;
    private JButton viewEmployeeButton;
    private JButton updateEmployeeButton;
    private JButton removeEmployeeButton;
    private JTextField employeeIDField;
    private JTextField employeeNameField;
    private JTextArea employeeDetailsArea;

    private EmployDetail currentEmployee; // To store current employee details for update

    public EmployeeManagementGUI() {
        super("Employee Management System");

        // Create UI components
        addEmployeeButton = new JButton("Add Employee");
        viewEmployeeButton = new JButton("View Employee");
        updateEmployeeButton = new JButton("Update Employee");
        removeEmployeeButton = new JButton("Remove Employee");
        employeeIDField = new JTextField(10);
        employeeNameField = new JTextField(15);
        employeeDetailsArea = new JTextArea(10, 30);

        // Add event listeners
        addEmployeeButton.addActionListener(this);
        viewEmployeeButton.addActionListener(this);
        updateEmployeeButton.addActionListener(this);
        removeEmployeeButton.addActionListener(this);

        // Layout UI components using a layout manager (e.g., GridLayout)
        // ... (code for layout omitted for brevity)

        // Display the GUI
        pack();
        setVisible(true);
    }

    @Override
    public void actionPerformed(ActionEvent e) {
        JButton clickedButton = (JButton) e.getSource();

        if (clickedButton == addEmployeeButton) {
            String name = employeeNameField.getText();
            // ... extract other employee details from UI
            createFile(name);
            clearFields(); // Clear input fields after adding
        } else if (clickedButton == viewEmployeeButton) {
            String id = employeeIDField.getText();
            try {
                viewFile(id);
            } catch (Exception ex) {
                ex.printStackTrace(); // Handle exceptions appropriately (show error message)
            }
        } else if (clickedButton == updateEmployeeButton) {
            if (currentEmployee != null) { // Check if an employee is selected for update
                String updatedInfo = employeeDetailsArea.getText();
                // ... extract specific update details based on currentEmployee
                try {
                    updateFile(currentEmployee.employ_id, updatedInfo);
                    JOptionPane.showMessageDialog(this, "Employee Updated Successfully!");
                } catch (IOException ex) {
                    ex.printStackTrace(); // Handle exceptions appropriately (show error message)
                }
                currentEmployee = null; // Clear current employee selection
                employeeDetailsArea.setText(""); // Clear update text area
            } else {
                JOptionPane.showMessageDialog(this, "Please select an employee to update!");
            }
        } else if (clickedButton == removeEmployeeButton) {
            String id = employeeIDField.getText();
            removeFile(id);
            clearFields(); // Clear input fields after removal
        }
    }

    // Existing logic methods from the original code (adapted for interaction with
    // UI)
    public void createFile(String name) {
        // ... existing logic with modifications for retrieving data from UI elements
    }

    public void viewFile(String id) throws Exception {
        // ... existing logic with modifications for displaying retrieved data in
        // employeeDetailsArea
        currentEmployee = new EmployDetail(); // Assuming view provides details to populate currentEmployee
    }

    public void updateFile(String id, String updatedInfo) throws IOException {
        // ... existing logic with modifications for using id and updatedInfo
    }

    public void removeFile(String id) {
        // ... existing logic with modifications for using id
    }

    private void clearFields() {
        employeeIDField.setText("");
        employeeNameField.setText("");
    }

    public static void main(String[] args) {
        new EmployeeManagementGUI();
    }
}

// Class definitions for EmployDetail, Employee_Show, Employee_Remove, and
// Employee_Update remain the same
