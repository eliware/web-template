import selectResponseFields from "./fields.mjs";

export default function createApiExampleResponse(request) {
  return {
    id: request.params.exampleId,
    name: request.body.name,
    ...selectResponseFields(request),
  };
}
