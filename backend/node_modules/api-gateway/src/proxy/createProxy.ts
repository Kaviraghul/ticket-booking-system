import { Request, Response } from "express";
import { createProxyMiddleware } from "http-proxy-middleware";
import { forwardRequestBody } from "./forwardRequestBody";

export const createServiceProxy = (routePrefix: string, target: string) =>
  createProxyMiddleware({
    target,

    changeOrigin: true,

    proxyTimeout: 10000,
    timeout: 10000,

    pathRewrite: {
      [`^${routePrefix}`]: "",
    },

    on: {
      proxyReq: (proxyReq, req) => {
        const request = req as Request;

        if (request.correlationId) {
          proxyReq.setHeader("x-correlation-id", request.correlationId);
        }

        forwardRequestBody(proxyReq, request);
      },

      proxyRes: (proxyRes, req) => {
        console.log(
          `[Proxy] ${req.method} ${req.url} -> ${proxyRes.statusCode}`,
        );
      },

      error: (err, req, res) => {
        const request = req as Request;
        const response = res as Response;

        response.status(502).json({
          message: "Bad gateway",
          target,
          correlationId: request.correlationId,
          error: err.message,
        });
      },
    },
  });
