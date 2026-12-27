
const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Middleware to log requests
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// In-memory "database" for products
let products = [];
let currentId = 1;

// Root endpoint
app.get('/', (req, res) => {
    res.send('Hello, Express!');
});

// GET /products - Returns list of products
app.get('/products', (req, res) => {
    res.json(products);
});

// POST /products - Add a new product
app.post('/products', (req, res) => {
    const { name, price } = req.body;

    const newProduct = {
        id: currentId++,
        name: name,
        price: Number(price)
    };

    products.push(newProduct);

    res.status(201).json(newProduct);
});

// PUT /products/:id - Update product
app.put('/products/:id', (req, res) => {
    const product = products.find(
        p => p.id === parseInt(req.params.id)
    );

    if (!product) {
        return res.status(404).json({
            error: 'Product not found'
        });
    }

    const { name, price } = req.body;

    if (name) product.name = name;
    if (typeof price === 'number') product.price = price;

    res.json(product);
});

// DELETE /products/:id - Delete product
app.delete('/products/:id', (req, res) => {
    const index = products.findIndex(
        p => p.id === parseInt(req.params.id)
    );

    if (index === -1) {
        return res.status(404).json({
            error: 'Product not found'
        });
    }

    products.splice(index, 1);

    res.status(204).send();
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
// READ all 
app.get('/api/students', async (req, res) => { 
const students = await Student.find().sort('usn'); 
res.json(students); 
}); 
 
// READ one 
app.get('/api/students/:id', async (req, res) => { 
const s = await Student.findById(req.params.id); 
s ? res.json(s) : res.status(404).json({ error: 'Not found' }); 
}); 