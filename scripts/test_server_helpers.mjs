import assert from "node:assert/strict";
import { isMissingStorageObject } from "../server.mjs";

assert.equal(isMissingStorageObject(404, "Not found"), true);
assert.equal(isMissingStorageObject(400, JSON.stringify({ statusCode: "404", code: "NoSuchKey" })), true);
assert.equal(isMissingStorageObject(400, JSON.stringify({ error: "not_found", message: "Object not found" })), true);
assert.equal(isMissingStorageObject(400, JSON.stringify({ error: "bad_request" })), false);

console.log("Server helper regression checks passed.");
