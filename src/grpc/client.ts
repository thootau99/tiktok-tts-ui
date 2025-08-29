import * as grpc from "@grpc/grpc-js";
import * as protoLoader from "@grpc/proto-loader";
import path from "path";
import fs from "fs";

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

const client = new proto.Greeter(
  `localhost:50052`,
  grpc.credentials.createInsecure()
);

const tiktokSessionId = process.argv[2] || "session-1";
const text = process.argv[3] || "Hello from client";
const speaker = process.argv[4] || "speaker1";

client.download(
  { tiktokSessionId, text, speaker },
  (err: any, response: any) => {
    if (err) {
      console.error("Error from server:", err);
      process.exit(1);
    }
    const chunk: Buffer = response.fileChunk;
    const outPath = path.join(process.cwd(), "out.bin");
    fs.writeFileSync(outPath, chunk);
    console.log("Wrote", chunk.length, "bytes to", outPath);
  }
);
