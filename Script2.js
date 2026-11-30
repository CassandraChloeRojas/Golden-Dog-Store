// Replace this with the actual Web App URL you copied from Google Apps Script
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbw6S-_iLXzJlyjhx-wSMZwvCjTFMBRI0frjcZwoRJRx3tUMUboJvduGZB1cnNV6nlQbXA/exec";

// Function to send order or contact data to Google Drive via Apps Script
async function saveToDatabase(payloadData) {
    try {
        const response = await fetch(GOOGLE_SCRIPT_URL, {
            method: "POST",
            mode: "no-cors", // Required for Google Apps Script web app endpoints
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payloadData)
        });
        
        console.log("Data successfully sent to Google Drive database!");
    } catch (error) {
        console.error("Error saving data:", error);
    }
}