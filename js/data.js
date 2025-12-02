window.productsData = [
    { id: 1, name: "Smart Watch Series 7", category: "Electronics", price: 299.00, stock: 45, status: "In Stock", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=60" },
    { id: 2, name: "Wireless Headphones", category: "Electronics", price: 159.00, stock: 5, status: "Low Stock", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=60" },
    { id: 3, name: "Nike Air Max", category: "Clothing", price: 120.00, stock: 120, status: "In Stock", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=60" },
    { id: 4, name: "Premium Face Cream", category: "Cosmetics", price: 45.00, stock: 0, status: "Out of Stock", image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=500&q=60" },
    { id: 5, name: "Ergonomic Office Chair", category: "Home & Garden", price: 250.00, stock: 15, status: "In Stock", image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&w=500&q=60" },
    { id: 6, name: "Gaming Mouse", category: "Electronics", price: 80.00, stock: 30, status: "In Stock", image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=500&q=60" }
];

window.customersData = [
    { id: 1, name: "John Doe", email: "john.doe@example.com", phone: "+1 (555) 123-4567", orders: 12, spend: 1240.00, lastOrder: "2023-10-24", avatar: "JD", color: "" },
    { id: 2, name: "Jane Smith", email: "jane.smith@example.com", phone: "+1 (555) 987-6543", orders: 5, spend: 450.50, lastOrder: "2023-10-22", avatar: "JS", color: "#e74c3c" },
    { id: 3, name: "Mike Johnson", email: "mike.j@example.com", phone: "+1 (555) 456-7890", orders: 22, spend: 3200.00, lastOrder: "2023-10-23", avatar: "MJ", color: "#2ecc71" },
    { id: 4, name: "Sarah Williams", email: "sarah.w@example.com", phone: "+1 (555) 789-0123", orders: 8, spend: 890.00, lastOrder: "2023-10-20", avatar: "SW", color: "#f39c12" },
    { id: 5, name: "Chris Brown", email: "chris.b@example.com", phone: "+1 (555) 321-7654", orders: 15, spend: 1500.00, lastOrder: "2023-10-25", avatar: "CB", color: "#9b59b6" }
];

window.salesData = {
    "2023": {
        "monthlyRevenue": [
            { "month": "Jan", "value": 45000 },
            { "month": "Feb", "value": 52000 },
            { "month": "Mar", "value": 48000 },
            { "month": "Apr", "value": 61000 },
            { "month": "May", "value": 55000 },
            { "month": "Jun", "value": 67000 },
            { "month": "Jul", "value": 72000 },
            { "month": "Aug", "value": 69000 },
            { "month": "Sep", "value": 75000 },
            { "month": "Oct", "value": 80000 },
            { "month": "Nov", "value": 85000 },
            { "month": "Dec", "value": 95000 }
        ],
        "weeklyOrders": [120, 150, 180, 140, 160, 190, 210],
        "categorySales": { "Coffee": 350, "Tea": 200, "Pastry": 150, "Snacks": 90 },
        "kpi": {
            "totalRevenue": 804000,
            "totalOrders": 12500,
            "totalCustomers": 3200,
            "conversionRate": 3.2,
            "avgOrderValue": 64,
            "returningCustomers": 42
        },
        "recentOrders": [
            { "id": 1001, "customer": "Alice Smith", "items": 3, "total": 45.50, "payment": "Credit Card", "status": "Completed", "date": "2023-01-15", "category": "Coffee" },
            { "id": 1002, "customer": "Bob Jones", "items": 1, "total": 12.00, "payment": "PayPal", "status": "Pending", "date": "2023-02-20", "category": "Pastry" },
            { "id": 1003, "customer": "Charlie Day", "items": 2, "total": 25.00, "payment": "Cash", "status": "Completed", "date": "2023-03-10", "category": "Tea" },
            { "id": 1004, "customer": "Diana Prince", "items": 5, "total": 150.00, "payment": "Credit Card", "status": "Completed", "date": "2023-04-05", "category": "Snacks" },
            { "id": 1005, "customer": "Evan Peters", "items": 2, "total": 30.00, "payment": "Stripe", "status": "Completed", "date": "2023-05-12", "category": "Coffee" },
            { "id": 1006, "customer": "Fiona Gallagher", "items": 1, "total": 15.00, "payment": "PayPal", "status": "Refunded", "date": "2023-06-25", "category": "Pastry" },
            { "id": 1007, "customer": "George Michael", "items": 3, "total": 60.00, "payment": "Credit Card", "status": "Completed", "date": "2023-07-30", "category": "Tea" },
            { "id": 1008, "customer": "Hannah Montana", "items": 4, "total": 100.00, "payment": "Cash", "status": "Completed", "date": "2023-08-14", "category": "Snacks" },
            { "id": 1009, "customer": "Ian Somerhalder", "items": 2, "total": 45.00, "payment": "Credit Card", "status": "Pending", "date": "2023-09-09", "category": "Coffee" },
            { "id": 1010, "customer": "Jack Black", "items": 1, "total": 10.00, "payment": "Stripe", "status": "Completed", "date": "2023-10-21", "category": "Pastry" },
            { "id": 1011, "customer": "Kevin Hart", "items": 3, "total": 75.00, "payment": "PayPal", "status": "Completed", "date": "2023-11-11", "category": "Tea" },
            { "id": 1012, "customer": "Liam Neeson", "items": 2, "total": 50.00, "payment": "Credit Card", "status": "Completed", "date": "2023-12-05", "category": "Snacks" }
        ]
    },
    "2024": {
        "monthlyRevenue": [
            { "month": "Jan", "value": 65000 },
            { "month": "Feb", "value": 59000 },
            { "month": "Mar", "value": 80000 },
            { "month": "Apr", "value": 81000 },
            { "month": "May", "value": 56000 },
            { "month": "Jun", "value": 55000 },
            { "month": "Jul", "value": 40000 },
            { "month": "Aug", "value": 75000 },
            { "month": "Sep", "value": 85000 },
            { "month": "Oct", "value": 90000 },
            { "month": "Nov", "value": 105000 },
            { "month": "Dec", "value": 115000 }
        ],
        "weeklyOrders": [150, 200, 170, 220, 190, 240, 260],
        "categorySales": { "Coffee": 380, "Tea": 210, "Pastry": 155, "Snacks": 95 },
        "kpi": {
            "totalRevenue": 906000,
            "totalOrders": 14200,
            "totalCustomers": 3800,
            "conversionRate": 3.8,
            "avgOrderValue": 68,
            "returningCustomers": 48
        },
        "recentOrders": [
            { "id": 2024, "customer": "John Doe", "items": 4, "total": 120.50, "payment": "Credit Card", "status": "Completed", "date": "2024-01-15", "category": "Coffee" },
            { "id": 2025, "customer": "Jane Smith", "items": 2, "total": 45.00, "payment": "PayPal", "status": "Pending", "date": "2024-02-10", "category": "Tea" },
            { "id": 2026, "customer": "Michael Brown", "items": 1, "total": 15.75, "payment": "Credit Card", "status": "Completed", "date": "2024-03-05", "category": "Pastry" },
            { "id": 2027, "customer": "Emily Davis", "items": 5, "total": 210.00, "payment": "Stripe", "status": "Refunded", "date": "2024-04-20", "category": "Coffee" },
            { "id": 2028, "customer": "Chris Wilson", "items": 3, "total": 85.20, "payment": "Credit Card", "status": "Completed", "date": "2024-05-12", "category": "Snacks" },
            { "id": 2029, "customer": "Sarah Lee", "items": 2, "total": 55.00, "payment": "Cash", "status": "Completed", "date": "2024-06-18", "category": "Tea" },
            { "id": 2030, "customer": "David Kim", "items": 1, "total": 25.00, "payment": "Credit Card", "status": "Pending", "date": "2024-07-22", "category": "Coffee" },
            { "id": 2031, "customer": "Lisa Wang", "items": 4, "total": 150.00, "payment": "PayPal", "status": "Completed", "date": "2024-08-30", "category": "Pastry" },
            { "id": 2032, "customer": "Tom Hanks", "items": 2, "total": 40.00, "payment": "Stripe", "status": "Completed", "date": "2024-09-14", "category": "Snacks" },
            { "id": 2033, "customer": "Jerry Seinfeld", "items": 1, "total": 12.00, "payment": "Cash", "status": "Completed", "date": "2024-10-05", "category": "Coffee" },
            { "id": 2034, "customer": "Elaine Benes", "items": 3, "total": 75.00, "payment": "Credit Card", "status": "Pending", "date": "2024-11-20", "category": "Tea" },
            { "id": 2035, "customer": "George Costanza", "items": 2, "total": 35.00, "payment": "PayPal", "status": "Completed", "date": "2024-12-15", "category": "Pastry" }
        ]
    },
    "2025": {
        "monthlyRevenue": [
            { "month": "Jan", "value": 85000 },
            { "month": "Feb", "value": 92000 },
            { "month": "Mar", "value": 88000 },
            { "month": "Apr", "value": 95000 },
            { "month": "May", "value": 98000 },
            { "month": "Jun", "value": 105000 },
            { "month": "Jul", "value": 110000 },
            { "month": "Aug", "value": 115000 },
            { "month": "Sep", "value": 120000 },
            { "month": "Oct", "value": 125000 },
            { "month": "Nov", "value": 130000 },
            { "month": "Dec", "value": 140000 }
        ],
        "weeklyOrders": [200, 250, 220, 280, 260, 300, 320],
        "categorySales": { "Coffee": 450, "Tea": 250, "Pastry": 180, "Snacks": 120 },
        "kpi": {
            "totalRevenue": 1303000,
            "totalOrders": 18500,
            "totalCustomers": 4500,
            "conversionRate": 4.2,
            "avgOrderValue": 72,
            "returningCustomers": 55
        },
        "recentOrders": [
            { "id": 3001, "customer": "Sarah Connor", "items": 2, "total": 55.00, "payment": "Credit Card", "status": "Completed", "date": "2025-01-15", "category": "Tea" },
            { "id": 3002, "customer": "Kyle Reese", "items": 1, "total": 25.00, "payment": "Cash", "status": "Pending", "date": "2025-02-16", "category": "Coffee" },
            { "id": 3003, "customer": "Ellen Ripley", "items": 3, "total": 80.00, "payment": "Stripe", "status": "Completed", "date": "2025-03-22", "category": "Snacks" },
            { "id": 3004, "customer": "Marty McFly", "items": 1, "total": 15.00, "payment": "Credit Card", "status": "Completed", "date": "2025-04-10", "category": "Pastry" },
            { "id": 3005, "customer": "Doc Brown", "items": 5, "total": 200.00, "payment": "PayPal", "status": "Completed", "date": "2025-05-05", "category": "Coffee" },
            { "id": 3006, "customer": "Luke Skywalker", "items": 2, "total": 40.00, "payment": "Cash", "status": "Refunded", "date": "2025-06-12", "category": "Tea" },
            { "id": 3007, "customer": "Han Solo", "items": 4, "total": 120.00, "payment": "Credit Card", "status": "Completed", "date": "2025-07-18", "category": "Snacks" },
            { "id": 3008, "customer": "Leia Organa", "items": 2, "total": 50.00, "payment": "Stripe", "status": "Completed", "date": "2025-08-25", "category": "Pastry" },
            { "id": 3009, "customer": "Tony Stark", "items": 10, "total": 500.00, "payment": "Credit Card", "status": "Completed", "date": "2025-09-30", "category": "Coffee" },
            { "id": 3010, "customer": "Steve Rogers", "items": 1, "total": 10.00, "payment": "Cash", "status": "Completed", "date": "2025-10-15", "category": "Tea" },
            { "id": 3011, "customer": "Natasha Romanoff", "items": 3, "total": 75.00, "payment": "PayPal", "status": "Pending", "date": "2025-11-20", "category": "Snacks" },
            { "id": 3012, "customer": "Bruce Banner", "items": 2, "total": 40.00, "payment": "Stripe", "status": "Completed", "date": "2025-12-10", "category": "Pastry" }
        ]
    }
};
