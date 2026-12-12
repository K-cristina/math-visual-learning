import { createApiServer } from "./app.js";

const PORT = Number(process.env.PORT ?? 8787);
const HOST = process.env.HOST ?? "127.0.0.1";
const server = createApiServer();

server.listen(PORT, HOST, () => {
  process.stdout.write("Northstar reasoning API listening at http://" + HOST + ":" + PORT + "\n");
});
