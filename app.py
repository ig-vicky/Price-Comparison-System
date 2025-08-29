from flask import Flask, render_template, request, redirect
import mysql.connector

app = Flask(__name__)

# MySQL connection
db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="admin123",   # your password
    database="price_comparison"
)
cursor = db.cursor(dictionary=True)

@app.route('/')
def home():
    cursor.execute("SELECT * FROM products")
    products = cursor.fetchall()
    return render_template("index.html", products=products)

@app.route('/add', methods=['GET', 'POST'])
def add_product():
    if request.method == 'POST':
        name = request.form['name']
        store = request.form['store']
        price = request.form['price']
        
        cursor.execute("INSERT INTO products (name, store, price) VALUES (%s, %s, %s)", 
                       (name, store, price))
        db.commit()
        return redirect('/')
    return render_template("add_product.html")

@app.route('/search', methods=['POST'])
def search():
    query = request.form['query']
    cursor.execute("SELECT * FROM products WHERE name LIKE %s", (f"%{query}%",))
    results = cursor.fetchall()
    return render_template("results.html", products=results, query=query)

if __name__ == "__main__":
    app.run(debug=True)
