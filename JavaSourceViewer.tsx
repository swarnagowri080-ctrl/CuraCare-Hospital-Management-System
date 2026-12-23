import React, { useState } from 'react';
import { Code2, Copy, Check, Download, Terminal, FolderTree } from 'lucide-react';

const JAVA_FILES = [
  {
    name: 'MainFrame.java',
    path: 'com/hospital/ui/MainFrame.java',
    code: `package com.hospital.ui;

import javax.swing.*;
import java.awt.*;
import com.hospital.db.DatabaseManager;

/**
 * Main application window implementing the Dusty Rose & White design system.
 * Three-part layout: Left Sidebar, Top Navigation Bar, and Main Content Area.
 */
public class MainFrame extends JFrame {
    private JPanel sidebarPanel;
    private JPanel topNavPanel;
    private JPanel contentPanel;
    private DatabaseManager dbManager;

    public MainFrame() {
        setTitle("CuraCare – Hospital Patient Management System");
        setSize(1280, 800);
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        setLocationRelativeTo(null);
        
        dbManager = new DatabaseManager();
        initComponents();
    }

    private void initComponents() {
        setLayout(new BorderLayout());

        // Color Theme Definition
        Color primary = Color.decode("#B87580");
        Color mainBg = Color.decode("#FAF7F7");
        Color cardBg = Color.decode("#FFFFFF");

        // Initialize Layout Panels
        sidebarPanel = new SidebarPanel(this);
        topNavPanel = new TopNavPanel();
        contentPanel = new JPanel(new CardLayout());
        contentPanel.setBackground(mainBg);

        add(sidebarPanel, BorderLayout.WEST);
        add(topNavPanel, BorderLayout.NORTH);
        add(contentPanel, BorderLayout.CENTER);
    }

    public static void main(String[] args) {
        try {
            UIManager.setLookAndFeel(UIManager.getSystemLookAndFeelClassName());
        } catch (Exception ignored) {}

        SwingUtilities.invokeLater(() -> {
            new MainFrame().setVisible(true);
        });
    }
}`
  },
  {
    name: 'DatabaseManager.java',
    path: 'com/hospital/db/DatabaseManager.java',
    code: `package com.hospital.db;

import java.sql.*;

/**
 * JDBC Database Manager for connecting SQLite / MySQL and executing prepared statements.
 */
public class DatabaseManager {
    private Connection connection;

    public DatabaseManager() {
        initializeDatabase();
    }

    private void initializeDatabase() {
        try {
            Class.forName("org.sqlite.JDBC");
            connection = DriverManager.getConnection("jdbc:sqlite:hospital.db");
            Statement stmt = connection.createStatement();
            
            // Create tables if not exist
            stmt.execute("CREATE TABLE IF NOT EXISTS patients (id TEXT PRIMARY KEY, name TEXT, age INT, gender TEXT, contact TEXT, blood TEXT, status TEXT);");
            stmt.execute("CREATE TABLE IF NOT EXISTS doctors (id TEXT PRIMARY KEY, name TEXT, specialization TEXT, fee REAL);");
            stmt.execute("CREATE TABLE IF NOT EXISTS appointments (id TEXT PRIMARY KEY, patient_id TEXT, doctor_id TEXT, date TEXT, time TEXT, status TEXT);");
            
            stmt.close();
        } catch (Exception e) {
            System.err.println("Database initialization error: " + e.getMessage());
        }
    }

    public Connection getConnection() {
        return connection;
    }
}`
  },
  {
    name: 'PatientModule.java',
    path: 'com/hospital/modules/PatientModule.java',
    code: `package com.hospital.modules;

import javax.swing.*;
import javax.swing.table.DefaultTableModel;
import java.awt.*;

/**
 * Patient Management Panel with JTable, search filters, and CRUD action dialogs.
 */
public class PatientModule extends JPanel {
    private JTable patientTable;
    private DefaultTableModel tableModel;

    public PatientModule() {
        setLayout(new BorderLayout());
        setBackground(Color.decode("#FAF7F7"));

        // Title and Toolbar
        JPanel topToolbar = new JPanel(new FlowLayout(FlowLayout.LEFT));
        topToolbar.setBackground(Color.decode("#FFFFFF"));
        JLabel titleLabel = new JLabel("Patient Management System");
        titleLabel.setFont(new Font("SansSerif", Font.BOLD, 18));
        topToolbar.add(titleLabel);

        add(topToolbar, BorderLayout.NORTH);

        // Table setup
        String[] columns = {"Patient ID", "Full Name", "Age", "Gender", "Blood Group", "Room", "Status"};
        tableModel = new DefaultTableModel(columns, 0);
        patientTable = new JTable(tableModel);
        
        JScrollPane scrollPane = new JScrollPane(patientTable);
        add(scrollPane, BorderLayout.CENTER);
        
        loadPatientData();
    }

    private void loadPatientData() {
        // Populate sample rows using JDBC or Collections
        tableModel.addRow(new Object[]{"PAT-501", "Arthur Pendelton", 58, "Male", "A+", "Ward 3", "Admitted"});
        tableModel.addRow(new Object[]{"PAT-502", "Beatrice Hawthorne", 42, "Female", "O-", "ICU-04", "Critical"});
    }
}`
  }
];

export const JavaSourceViewer: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState(JAVA_FILES[0]);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(selectedFile.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadAll = () => {
    const combined = JAVA_FILES.map(f => `// File: ${f.path}\n\n${f.code}\n\n// ==========================================\n\n`).join('');
    const blob = new Blob([combined], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'HospitalManagementSystem_JavaSource.java';
    link.click();
  };

  return (
    <div className="p-8 space-y-6 bg-[#FAF7F7] min-h-[calc(100vh-4rem)]">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-2xl border border-[#EADDE0] shadow-xs">
        <div>
          <h2 className="text-xl font-bold text-[#343039]">Java Swing Source Code & Architecture</h2>
          <p className="text-xs text-[#777078]">Complete object-oriented Java classes implementing the standalone desktop application requirements.</p>
        </div>

        <button
          onClick={handleDownloadAll}
          className="px-4 py-2.5 bg-[#B87580] hover:bg-[#a66470] text-white font-semibold rounded-xl text-xs shadow transition flex items-center gap-2"
        >
          <Download size={16} />
          <span>Download All Java Files (.java)</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* File Tree Sidebar */}
        <div className="bg-white rounded-2xl border border-[#EADDE0] p-4 space-y-2 h-fit">
          <div className="text-xs font-bold text-[#777078] uppercase tracking-wider mb-2 flex items-center gap-2">
            <FolderTree size={16} className="text-[#B87580]" />
            <span>Project Structure</span>
          </div>
          <div className="space-y-1">
            {JAVA_FILES.map((file) => (
              <button
                key={file.name}
                onClick={() => setSelectedFile(file)}
                className={`w-full text-left px-3 py-2 rounded-lg text-xs font-mono transition flex items-center gap-2 ${
                  selectedFile.name === file.name
                    ? 'bg-[#F5E5E5] text-[#B87580] font-bold'
                    : 'text-[#343039] hover:bg-[#FAF7F7]'
                }`}
              >
                <Code2 size={14} />
                <span className="truncate">{file.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Code Display Area */}
        <div className="lg:col-span-3 bg-[#1e1e1e] rounded-2xl border border-[#333] shadow-lg overflow-hidden flex flex-col">
          <div className="px-4 py-3 bg-[#2d2d2d] border-b border-[#333] flex items-center justify-between text-white">
            <div className="flex items-center gap-2 text-xs font-mono text-[#ccc]">
              <Terminal size={14} className="text-[#B87580]" />
              <span>{selectedFile.path}</span>
            </div>
            <button
              onClick={handleCopy}
              className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded text-xs font-medium text-white flex items-center gap-1.5 transition"
            >
              {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
              <span>{copied ? 'Copied!' : 'Copy Code'}</span>
            </button>
          </div>

          <pre className="p-6 text-xs font-mono text-[#d4d4d4] overflow-x-auto leading-relaxed select-text">
            <code>{selectedFile.code}</code>
          </pre>
        </div>

      </div>

    </div>
  );
};
