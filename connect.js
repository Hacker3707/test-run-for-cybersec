package com.example.demo;

import javax.servlet.http.HttpServletRequest;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.Statement;

public class UserController {

    public void handleRequest(HttpServletRequest request) {
        try {
            // 1. SOURCE: Nhận dữ liệu không tin cậy trực tiếp từ người dùng
            String username = request.getParameter("username");

            Connection conn = DriverManager.getConnection("jdbc:mysql://localhost:3306/db", "root", "password");
            Statement statement = conn.createStatement();

            // 2. DATAFLOW: Nối chuỗi trực tiếp tạo câu SQL nguy hiểm
            String sqlQuery = "SELECT * FROM users WHERE username = '" + username + "'";

            // 3. SINK: Thực thi câu lệnh SQL bị lỗi SQL Injection
            ResultSet resultSet = statement.executeQuery(sqlQuery);

            while (resultSet.next()) {
                System.out.println("User found: " + resultSet.getString("email"));
            }

        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
