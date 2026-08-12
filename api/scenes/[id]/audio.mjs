import { handleNodeRequest } from "../../../server.mjs";

export const config = {
  maxDuration: 60,
};

export default function handler(req, res) {
  const id = String(req.query?.id || "");
  req.url = `/api/scenes/${encodeURIComponent(id)}/audio`;
  return handleNodeRequest(req, res);
}
