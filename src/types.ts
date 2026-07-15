export type JSONSchema =
  | ObjectSchema
  | ArraySchema
  | PrimitiveSchema
  | Record<string, unknown>;

export type ObjectSchema = {
  type?: "object";
  title?: string;
  description?: string;
  properties?: Record<string, JSONSchema>;
  required?: string[];
  default?: Record<string, unknown>;
};

export type ArraySchema = {
  type?: "array";
  title?: string;
  description?: string;
  items?: JSONSchema;
  default?: unknown[];
};

export type PrimitiveSchema = {
  type?: "string" | "number" | "integer" | "boolean" | "null";
  title?: string;
  description?: string;
  enum?: Array<string | number | boolean | null>;
  default?: string | number | boolean | null;
  format?: string;
};
