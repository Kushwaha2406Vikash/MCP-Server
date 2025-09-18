import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

async function main() {
  const transport = new StdioClientTransport({
    command: "node",
    args: ["server.js"],  // adjust to the path if needed
  });

  const client = new Client(
    { name: "mcp-client", version: "1.0.0" },
    { capabilities: {} }
  );

  await client.connect(transport);

  const response = await client.request(
    { method: "tools/call", params: { name: "getWeatherDataByCityName", arguments: { city: "Noida" } } },
    // You may include CallToolResultSchema if you're validating schemas
  );

  console.log("Response:", response);

  await transport.close();
}

main().catch(console.error);
