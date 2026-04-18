const API_URL = "http://localhost:8080/api/expenses";


document.addEventListener("DOMContentLoaded", () => {
    fetchExpenses();
});


async function fetchExpenses() {
    try {
        const response = await fetch(API_URL);
        const expenses = await response.json();
        
        const tableBody = document.getElementById("expenseTableBody");
        tableBody.innerHTML = ""; 
        expenses.forEach(expense => {
            const row = `
                <tr>
                    <td>${expense.date}</td>
                    <td>${expense.description}</td>
                    <td><span class="category-badge">${expense.category}</span></td>
                    <td>$${expense.amount.toFixed(2)}</td>
                    <td>
                        <button class="delete-btn" onclick="deleteExpense(${expense.id})">Delete</button>
                    </td>
                </tr>
            `;
            tableBody.innerHTML += row;
        });
    } catch (error) {
        console.error("Error fetching expenses:", error);
        alert("Could not connect to the server.");
    }
}


async function addExpense() {
    const description = document.getElementById("description").value;
    const amount = document.getElementById("amount").value;
    const category = document.getElementById("category").value;
    const date = new Date().toISOString().split('T')[0]; 


    if (!description || !amount) {
        alert("Please fill in both description and amount!");
        return;
    }

    const expenseData = { description, amount, category, date };

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(expenseData)
        });

        if (response.ok) {
            
            document.getElementById("description").value = "";
            document.getElementById("amount").value = "";
            
            fetchExpenses();
        }
    } catch (error) {
        console.error("Error adding expense:", error);
    }
}


async function deleteExpense(id) {
    if (confirm("Are you sure you want to delete this?")) {
        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: "DELETE"
            });

            if (response.ok) {
                fetchExpenses(); 
                
            } else {
                
                const errorData = await response.json();
                alert("Error: " + errorData.message);
            }
        } catch (error) {
            console.error("Error deleting expense:", error);
        }
    }
}