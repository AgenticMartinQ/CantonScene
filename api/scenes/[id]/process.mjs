import { handleNodeRequest } from "../../../server.mjs";

export const config = {
  maxDuration: 60,
};

export default function handler(req, res) {
  const id = String(req.query?.id || "");
  const stage = String(req.query?.stage || "analyze");
  req.url = `/api/scenes/${encodeURIComponent(id)}/process?stage=${encodeURIComponent(stage)}`;
  return handleNodeRequest(req, res);
}
