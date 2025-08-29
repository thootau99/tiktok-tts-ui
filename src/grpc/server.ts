import * as grpc from "@grpc/grpc-js";
import * as protoLoader from "@grpc/proto-loader";
import { randomUUID } from "crypto";
import path from "path";
import { config, createAudioFromText } from "tiktok-tts";
import { readFile } from "fs";
// Use the provided proto for TikTok generate
const PROTO_PATH = path.join(
  __dirname,
  "..",
  "..",
  "proto",
  "tiktok-generate.proto"
);
const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: false,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
});
const proto: any = grpc.loadPackageDefinition(packageDefinition).tiktokGenerate;

// Unary RPC: download(request) -> reply with bytes fileChunk
function download(call: any, callback: any) {
  const req = call.request || {};
  console.log("download request:", req);

  // For demo purposes return a small binary payload containing text metadata + original text
  const speaker = req.speaker || "unknown";
  const text = req.text || "";
  const session = req.tiktokSessionId || "";
  const audioUUID = randomUUID();
  config(session);
  createAudioFromText(text, `/audio-output/${audioUUID}`, speaker);
  callback(null, { uuid: audioUUID });
}

function getServer() {
  const server = new grpc.Server();
  // The service name comes from the proto package: tiktokGenerate.Greeter
  server.addService(proto.Greeter.service, { download });
  return server;
}

const server = getServer();
const port = process.env.PORT || "50052";
server.bindAsync(
  `0.0.0.0:${port}`,
  grpc.ServerCredentials.createInsecure(),
  (err, bindPort) => {
    if (err) {
      console.error("Server bind error:", err);
      return;
    }
    server.start();
    console.log(`gRPC server running at 0.0.0.0:${bindPort}`);
  }
);
