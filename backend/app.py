from flask import Flask, jsonify, request
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash

app = Flask(__name__)
CORS(app)

# Temporary in-memory data for first local demonstration.
# PostgreSQL schema is provided in database/schema.sql for the database version.
users = []
products = [
    {"id": 1, "name": "Laptop", "description": "High performance laptop", "price": 899.99},
    {"id": 2, "name": "Headphones", "description": "Wireless headphones", "price": 99.99},
    {"id": 3, "name": "Keyboard", "description": "Mechanical keyboard", "price": 49.99},
    {"id": 4, "name": "Mouse", "description": "Wireless mouse", "price": 29.99}
]

cart = []
orders = []


@app.route("/")
def home():
    return jsonify({"message": "E-Commerce Cloud Platform Backend is running"})


@app.route("/api/register", methods=["POST"])
def register():
    data = request.get_json()

    if not data or not data.get("full_name") or not data.get("email") or not data.get("password"):
        return jsonify({"message": "Full name, email, and password are required"}), 400

    for user in users:
        if user["email"] == data["email"]:
            return jsonify({"message": "Email already registered"}), 409

    hashed_password = generate_password_hash(data["password"])

    user = {
        "id": len(users) + 1,
        "full_name": data["full_name"],
        "email": data["email"],
        "password": hashed_password,
        "role": "customer"
    }

    users.append(user)
    return jsonify({"message": "User registered successfully"}), 201


@app.route("/api/login", methods=["POST"])
def login():
    data = request.get_json()

    if not data or not data.get("email") or not data.get("password"):
        return jsonify({"message": "Email and password are required"}), 400

    for user in users:
        if user["email"] == data["email"] and check_password_hash(user["password"], data["password"]):
            return jsonify({
                "message": "Login successful",
                "user": {
                    "id": user["id"],
                    "full_name": user["full_name"],
                    "email": user["email"],
                    "role": user["role"]
                }
            })

    return jsonify({"message": "Invalid email or password"}), 401


@app.route("/api/products", methods=["GET"])
def get_products():
    return jsonify(products)


@app.route("/api/cart", methods=["POST"])
def add_to_cart():
    data = request.get_json()

    if not data or not data.get("id") or not data.get("name") or not data.get("price"):
        return jsonify({"message": "Valid product information is required"}), 400

    cart.append(data)
    return jsonify({"message": "Product added to cart", "cart": cart})


@app.route("/api/cart", methods=["GET"])
def get_cart():
    return jsonify(cart)


@app.route("/api/orders", methods=["POST"])
def create_order():
    data = request.get_json() or {}
    total = data.get("total", 0)

    if len(cart) == 0:
        return jsonify({"message": "Cart is empty"}), 400

    order = {
        "id": len(orders) + 1,
        "items": cart.copy(),
        "total": total,
        "status": "pending"
    }

    orders.append(order)
    cart.clear()

    return jsonify({"message": "Order placed successfully", "order": order}), 201


@app.route("/api/orders", methods=["GET"])
def get_orders():
    return jsonify(orders)


if __name__ == "__main__":
    app.run(debug=True)
