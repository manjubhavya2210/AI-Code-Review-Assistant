export const SUPPORTED_LANGUAGES = [
  { id: 'java', name: 'Java', extension: '.java', icon: 'FileCode' },
  { id: 'javascript', name: 'JavaScript', extension: '.js', icon: 'FileCode' },
  { id: 'typescript', name: 'TypeScript', extension: '.ts', icon: 'FileCode' },
  { id: 'python', name: 'Python', extension: '.py', icon: 'FileCode' },
  { id: 'c', name: 'C', extension: '.c', icon: 'FileCode' },
  { id: 'cpp', name: 'C++', extension: '.cpp', icon: 'FileCode' },
  { id: 'html', name: 'HTML', extension: '.html', icon: 'FileCode' },
  { id: 'css', name: 'CSS', extension: '.css', icon: 'FileCode' },
  { id: 'sql', name: 'SQL', extension: '.sql', icon: 'FileCode' },
];

export const STARTER_SNIPPETS = {
  javascript: `// Example JavaScript Code
function calculateTotal(items) {
  var total = 0;
  for (var i = 0; i < items.length; i++) {
    if (items[i].price != null) {
      total = total + items[i].price * items[i].quantity;
    }
  }
  return total;
}

// Sample call
const cart = [
  { name: "Laptop", price: 999.99, quantity: 1 },
  { name: "Mouse", price: 25.50, quantity: 2 }
];
console.log("Total:", calculateTotal(cart));`,

  python: `# Example Python Code
def process_user_data(users):
    result = []
    for u in users:
        if u.get('status') == 'active':
            # Potential inefficient operation inside loop
            info = {"id": u['id'], "name": u['name'].upper()}
            result.append(info)
    return result

sample_users = [
    {"id": 1, "name": "Alice", "status": "active"},
    {"id": 2, "name": "Bob", "status": "inactive"}
]
print(process_user_data(sample_users))`,

  typescript: `// Example TypeScript Code
interface User {
  id: number;
  name: string;
  role?: string;
}

function getUserPermission(user: User): string {
  if (user.role == "admin") {
    return "FULL_ACCESS";
  } else if (user.role == "editor") {
    return "EDIT_ACCESS";
  }
  return "READ_ONLY";
}`,

  java: `// Example Java Code
public class CustomerService {
    public double applyDiscount(double originalPrice, int userAge) {
        if (userAge > 65) {
            return originalPrice * 0.80; // 20% senior discount
        } else if (userAge < 18) {
            return originalPrice * 0.90; // 10% youth discount
        }
        return originalPrice;
    }
}`,

  cpp: `// Example C++ Code
#include <iostream>
#include <vector>

int findMax(const std::vector<int>& numbers) {
    int maxVal = numbers[0]; // Potential out-of-bounds if vector is empty
    for (size_t i = 1; i < numbers.size(); ++i) {
        if (numbers[i] > maxVal) {
            maxVal = numbers[i];
        }
    }
    return maxVal;
}`,

  c: `// Example C Code
#include <stdio.h>
#include <string.h>

void safeCopy(char *dest, const char *src) {
    // Basic unsafe string operation example
    strcpy(dest, src);
}`,

  html: `<!-- Example HTML -->
<div class="user-card">
  <img src="avatar.png" alt="Profile Picture">
  <h2>John Doe</h2>
  <button onclick="alert('Clicked')">Contact</button>
</div>`,

  css: `/* Example CSS */
.card-container {
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #1e293b;
  border-radius: 8px;
  padding: 1.5rem;
}`,

  sql: `-- Example SQL Query
SELECT u.id, u.username, o.amount, o.order_date
FROM users u
LEFT JOIN orders o ON u.id = o.user_id
WHERE o.status = 'completed' OR o.status IS NULL
ORDER BY o.order_date DESC;`,
};
