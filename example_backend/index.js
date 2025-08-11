const express = require('express');
const axios = require('axios');
const cors = require('cors');
const app = express();
const port = 8080;

// Middleware to parse JSON bodies
app.use(cors());

app.use(express.json());

app.post('/create-web-call', async (req, res) => {
    const { agent_id, metadata, retell_llm_dynamic_variables } = req.body;

    // Prepare the payload for the API request
    const payload = { agent_id };

    // Conditionally add optional fields if they are provided
    if (metadata) {
        payload.metadata = metadata;
    }

    if (retell_llm_dynamic_variables) {
        payload.retell_llm_dynamic_variables = retell_llm_dynamic_variables;
    }

    try {
        const response = await axios.post(
            'https://api.retellai.com/v2/create-web-call',
            payload,
            {
                headers: {
                    'Authorization': 'Bearer key_124ac5e054a6fd3457bb56561537', // Replace with your actual Bearer token
                    'Content-Type': 'application/json',
                },
            }
        );
        res.status(201).json(response.data);
    } catch (error) {
        console.error('Error creating web call:', error.response?.data || error.message);
        res.status(500).json({ error: 'Failed to create web call' });
    }
});


app.get('/get-call-details/:callId', async (req, res) => {
    const { callId } = req.params;

    try {
        const response = await axios.get(
            `https://api.retellai.com/v2/get-call/${callId}`,
            {
                headers: {
                    'Authorization': 'Bearer key_124ac5e054a6fd3457bb56561537',
                },
            }
        );
        debugger
        res.json(response.data);
    } catch (error) {
        debugger
        console.error('Error fetching call details:', error.response?.data || error.message);
        res.status(500).json({ error: 'Failed to fetch call details' });
    }
});

// Start the server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
