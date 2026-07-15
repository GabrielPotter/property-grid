/* eslint-disable @typescript-eslint/no-explicit-any */
import type { JSONSchemaProperty, JSONSchemaType } from "../components/PropertyGridFromSchema";

export function generateDefaultDataFromSchema(schema: JSONSchemaType): Record<string, any> {
  return generateFromObjectSchema(schema);
}

function generateFromObjectSchema(schema: JSONSchemaProperty): any {
  if (schema.type === "object" && schema.properties) {
    const obj: Record<string, any> = {};
    for (const [key, prop] of Object.entries(schema.properties)) {
      obj[key] = generateDefaultValue(prop);
    }
    return obj;
  }
  return {};
}

function generateDefaultValue(schema: JSONSchemaProperty): any {
  switch (schema.type) {
    case "string":
      return schema.enum?.[0] ?? "";
    case "number":
      return 0;
    case "boolean":
      return false;
    case "object":
      return generateFromObjectSchema(schema);
    default:
      return null;
  }
}
