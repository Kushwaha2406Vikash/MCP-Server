I will convert this information into a `README.md` file.

````markdown
# 🌦️ MCP Server - Weather Data Fetcher

This project is a **Model Context Protocol (MCP) server** that provides simple weather data based on city names. It demonstrates how to use **Node.js, MCP SDK, and Zod** to build a server and client that communicate over `stdio`.

---

## 📌 Features

- ✅ MCP Server built using `@modelcontextprotocol/sdk`
- ✅ Provides weather details (temperature + forecast) for cities
- ✅ Example: *Noida → 30°C, chance to rain* | *Delhi → 45°C, high temperature*
- ✅ Validates input with **Zod**
- ✅ Includes **client script** for testing

---

## 🛠️ Tech Stack

- **Node.js** (v18+ recommended)
- **MCP SDK** (`@modelcontextprotocol/sdk`)
- **Zod** for schema validation
- **Tested with STDIO client-server transport**

---

## 📂 Project Structure

```yaml
mcpserver/
│── package.json
│── server.js # MCP Server (Weather Data Fetcher)
│── client.js # MCP Client to test requests
│── node_modules/
│── .gitignore
````

-----

## ⚙️ Installation

1.  **Clone the repository:**

    ```bash
    git clone [https://github.com/your-username/mcpserver.git](https://github.com/your-username/mcpserver.git)
    cd mcpserver
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

-----

## 🚀 Usage

1.  **Start the Server**

    ```bash
    node server.js
    ```

2.  **Run the Client**

    ```bash
    node client.js
    ```

-----

## 📡 Example Output

**Request:**

```js
{
  method: "tools/call",
  params: {
    name: "getWeatherDataByCityName",
    arguments: { city: "Noida" }
  }
}
```

**Response:**

```json
{
  "content": [
    { "type": "text", "text": "{\"temp\":\"30\",\"forecast\":\"chance to rain\"}" }
  ]
}
```

-----

## 🧪 Supported Cities

  - **Noida** → `{ temp: "30", forecast: "chance to rain" }`
  - **Delhi** → `{ temp: "45", forecast: "high temperature" }`
  - **Any other** → `{ temp: null, error: "unable to fetch data" }`

-----

## 📜 License

This project is licensed under the ISC License.

```
```
