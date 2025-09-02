const express = require('express');
const { PrismaClient } = require('./generated/prisma');
const prisma = new PrismaClient();
const app = express();

app.use(express.json());
//this is for one to one relations
app.post('/api/users', async (req, res) => {
    const { name } = req.body;

    try {
        const user = await prisma.user.create({
            data: {
                profile: {
                    create: {
                        name: name,
                    },
                },
            },
            include: {
                profile: true,
            },
        });
        res.json(user);
    } catch (error) {
        res.status(500).json({ error: 'Error creating user with profile', details: error.message });
    }
});

app.post("/api/products", async (req, res) => {
    const { product_name, userId } = req.body;
    try {
        const new_product = await prisma.products.create({
            data: {
                product_name: product_name,
                user: {
                    connect: { id: userId }
                },
            },
            include: {
                user: true,
            },
        });
        res.json(new_product);
    } catch (error) {
        res.status(500).json({ error: 'Error creating product', details: error.message });
    }
});

app.get("/", (req, res) => {
    res.send("Hello There Backend Server is ON...")
})
app.post("/api/delete", async (req, res) => {
    const { userId } = req.body;
    try {
        const deleteUser = await prisma.user.delete({
            where: {
                id: userId
            }
        })
        console.log("Deleted User", deleteUser)
        res.status(200).json({ message: "Deletion Success" });
    } catch (error) {
        res.status(500).json({ error: 'deleting user', details: error.message });

    }

})

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
