/* eslint-disable @typescript-eslint/no-explicit-any */
import type { JSONSchema } from "../types";

export function generateDefaultDataFromSchema(schema: JSONSchema): any {
  return getDefaultValueForSchema(schema);
}

export function getDefaultValueForSchema(schema: JSONSchema | undefined): any {
  if (!schema) return null;

  const explicitDefault = (schema as any).default;
  if (explicitDefault !== undefined) return explicitDefault;

  switch ((schema as any).type) {
    case "object": {
      const obj: Record<string, any> = {};
      const properties = (schema as any).properties ?? {};
      for (const [key, prop] of Object.entries(properties)) {
        obj[key] = getDefaultValueForSchema(prop as JSONSchema);
      }
      return obj;
    }
    case "array":
      return [];
    case "string":
      return (schema as any).enum?.[0] ?? "";
    case "integer":
    case "number":
      return 0;
    case "boolean":
      return false;
    case "null":
      return null;
    default:
      return null;
  }
}
