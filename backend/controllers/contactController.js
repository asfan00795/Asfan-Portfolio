import db from "../config/db.js";

export const createContact = async (req, res) => {
    try {
        const { name, email, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const cleanName = String(name).trim();
        const cleanEmail = String(email).trim();
        const cleanMessage = String(message).trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (
            cleanName.length < 2 ||
            cleanName.length > 100 ||
            !emailPattern.test(cleanEmail) ||
            cleanEmail.length > 150 ||
            cleanMessage.length < 10 ||
            cleanMessage.length > 3000
        ) {
            return res.status(400).json({
                success: false,
                message: "Please enter valid contact details and a message of 10–3000 characters."
            });
        }

        const sql = `
            INSERT INTO contacts (name, email, message)
            VALUES (?, ?, ?)
        `;

        await db.execute(sql, [
            cleanName,
            cleanEmail,
            cleanMessage
        ]);

        res.status(201).json({
            success: true,
            message: "Your message has been submitted successfully!"
        });

    } catch (error) {
        console.error("Contact error:", error);

        res.status(500).json({
            success: false,
            message: "Something went wrong. Please try again later."
        });
    }
};