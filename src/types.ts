export type JSONSchemaType = {
  title?: string;
  type: "object";
  properties: {
    [key: string]: JSONSchemaProperty;
  };
};

export type JSONSchemaProperty =
  | StringSchema
  | NumberSchema
  | BooleanSchema
  | ObjectSchema;

export type StringSchema = {
  type: "string";
  title?: string;
  enum?: string[];
};

export type NumberSchema = {
  type: "number";
  title?: string;
};

export type BooleanSchema = {
  type: "boolean";
  title?: string;
};

export type ObjectSchema = {
  type: "object";
  title?: string;
  properties: {
    [key: string]: JSONSchemaProperty;
  };
};
