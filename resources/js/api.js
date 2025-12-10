export const API_URL = window.APP_URL || "http://localhost:8000";

// GET
export async function apiGet(endpoint) {
    const res = await fetch(`${API_URL}/api/${endpoint}`);
    return await res.json();
}

// POST / PUT WITH PROPER METHOD
export async function apiSend(endpoint, method = "POST", data = null) {

    let options = { method };

    if (data instanceof FormData) {
        options.body = data;
    } else if (data) {
        options.headers = { "Content-Type": "application/json" };
        options.body = JSON.stringify(data);
    }

    try {
        const res = await fetch(`${API_URL}/api/${endpoint}`, options);
        
        const text = await res.text();
        try {
            return JSON.parse(text);
        } catch {
            console.error("Server returned non-JSON:", text);
            return { error: { general: ["Server error (non-JSON response)"] }};
        }

    } catch (err) {
        console.error("Send error:", err);
        return { error: { general: ["Something went wrong"] } };
    }
}

// DELETE
export async function apiDelete(endpoint) {
    const res = await fetch(`${API_URL}/api/${endpoint}`, { method: "DELETE" });
    return await res.json();
}
