import { Request } from "express";

export const forwardRequestBody = (proxyReq: any, req: Request) => {
  if (req.body && Object.keys(req.body).length > 0) {
    const bodyData = JSON.stringify(req.body);

    proxyReq.setHeader("Content-Type", "application/json");

    proxyReq.setHeader("Content-Length", Buffer.byteLength(bodyData));

    proxyReq.write(bodyData);
  }
};
