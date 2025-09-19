const fs = require('fs-extra');
const path = require('path');

exports.handler = async (event, context) => {
    const { username, password } = JSON.parse(event.body);

    // Path to the local JSON file where user data is stored
    const filePath = path.join(__dirname, '..', 'data', 'users.json');

    try {
        // Check if the JSON file exists
        let users = [];
        if (fs.existsSync(filePath)) {
            // Read the current data if the file exists
            users = await fs.readJson(filePath);
        }

        // Check if the username already exists
        const userExists = users.find(user => user.username === username);
        if (userExists) {
            return {
                statusCode: 400,
                body: JSON.stringify({ message: 'Username already taken.' })
            };
        }

        // Add the new user to the users array
        users.push({ username, password });

        // Write the updated users list back to the JSON file
        await fs.writeJson(filePath, users);

        return {
            statusCode: 200,
            body: JSON.stringify({ message: 'User registered successfully!' })
        };
    } catch (error) {
        console.error('Error saving user data:', error);
        return {
            statusCode: 500,
            body: JSON.stringify({ message: 'Internal Server Error' })
        };
    }
};
