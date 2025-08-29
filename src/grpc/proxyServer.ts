import express from "express";
import cors from "cors";
import * as grpc from "@grpc/grpc-js";
import * as protoLoader from "@grpc/proto-loader";
import path from "path";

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

const grpcClient = new proto.Greeter(
  `backend:50052`,
  grpc.credentials.createInsecure()
);

const app = express();
app.use(cors());
app.use(express.json({ limit: "10mb" }));

// POST /api/download { tiktokSessionId, text, speaker }
app.post("/api/download", (req, res) => {
  const body = req.body || {};
  console.log("proxy received", body);
  grpcClient.download(body, (err: any, response: any) => {
    if (err) {
      console.error("gRPC error:", err);
      return res.status(500).json({ error: String(err) });
    }
    const chunk: string = response.uuid;
    res.json({ uuid: chunk });
  });
});

const port = process.env.PORT || 50053;
app.listen(port, () => {
  console.log(`REST->gRPC proxy listening on http://backend:${port}`);
});
