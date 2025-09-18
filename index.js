import { McpServer, ResourceTemplate } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";


const server = new McpServer({
  name: "Weather Data Fetcher",
  version: "1.0.0"
});

async function getWeatherDataByCity(city='') {
    
    if(city.toLowerCase() == 'noida'){
        return {temp:'30',forcast:'chance to rain'}
    }

     if(city.toLowerCase() == 'delhii'){
         return {temp:'45',forcast:'high temperature'}
    }

    return {temp:null,error:'unable to fetch data'}
    }

server.tool('getWeatherDataByCityName',{
    city:z.string(),
},async({city})=>{

    return {

          content: [{ type: "text", text: JSON.stringify(await getWeatherDataByCity(city)) }]
    }
});

async function init() {
    const transport = new StdioServerTransport();
     await server.connect(transport);
}
init()