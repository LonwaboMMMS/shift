import { handleApi } from "../../src/routes/api.js";

export async function onRequest(context) {
  return handleApi(context.request, context.env);
}
