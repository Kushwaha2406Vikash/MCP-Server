import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

// Create MCP Server
const server = new McpServer({
  name: "Weather Data Fetcher",
  version: "1.0.0"
});

// Weather function
async function getWeatherDataByCity(city = "") {
  if (city.toLowerCase() === "noida") {
    return { temp: "30", forecast: "chance to rain" };
  }

  if (city.toLowerCase() === "delhi") {
    return { temp: "45", forecast: "high temperature" };
  }

  return { temp: null, error: "unable to fetch data" };
}

// Register tool
server.tool(
  "getWeatherDataByCityName",
  {
    city: z.string(),
  },
  async ({ city }) => {
    return {
      content: [
        { type: "text", text: JSON.stringify(await getWeatherDataByCity(city)) }
      ]
    };
  }
);

// Start server
async function init() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}
init();
