export default function selectResponseFields(request) {
  const fields = {};
  if (request.body.description !== undefined) fields.description = request.body.description;
  if (request.query.source !== undefined) fields.source = request.query.source;
  return fields;
}
