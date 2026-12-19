import { expect, test } from "@jest/globals";
import selectResponseFields from "../../../src/backend/api-example/fields.mjs";

test("omits absent optional fields", () => {
  expect(selectResponseFields({ body: {}, query: {} })).toEqual({});
});

test("preserves optional fields and empty descriptions", () => {
  expect(
    selectResponseFields({ body: { description: "" }, query: { source: "template" } }),
  ).toEqual({ description: "", source: "template" });
});
