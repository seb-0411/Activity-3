document.getElementById("sendBtn").addEventListener("click", async () => {
    const method = document.getElementById("options").value;
    const url = document.getElementById("url").value;
    const details = document.getElementById("details").value;

    try {
        const options = {
            method: method,
            headers: {
                "Content-Type": "application/json"
            }
        };

        if (method !== "GET" && method !== "DELETE") {
            options.body = JSON.stringify(JSON.parse(details || "{}")); 
        }

        const response = await fetch(url, options);

        let result;
        try {
            result = await response.json();
            document.getElementById("responseOutput").textContent = JSON.stringify(result, null, 2);
        } catch {
            result = await response.text();
            document.getElementById("responseOutput").textContent = result;
        }
    } catch (error) {
        document.getElementById("responseOutput").textContent = "Error: " + error.message;
    }
});
