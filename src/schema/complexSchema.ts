import type { JSONSchemaType } from "../components/PropertyGridFromSchema";

export const complexSchema: JSONSchemaType = {
  title: "Application Settings",
  type: "object",
  properties: {
    window: {
      type: "object",
      title: "Window Settings",
      properties: {
        title: { type: "string", title: "Window Title" },
        width: { type: "number", title: "Width" },
        height: { type: "number", title: "Height" },
        resizable: { type: "boolean", title: "Resizable" },
      },
    },
    database: {
      type: "object",
      title: "Database Configuration",
      properties: {
        host: { type: "string", title: "Host" },
        port: { type: "number", title: "Port" },
        credentials: {
          type: "object",
          title: "Credentials",
          properties: {
            username: { type: "string", title: "Username" },
            password: { type: "string", title: "Password" },
            security: {
              type: "object",
              title: "Security Settings",
              properties: {
                useSSL: { type: "boolean", title: "Use SSL" },
                certificatePath: { type: "string", title: "Certificate Path" },
              },
            },
          },
        },
      },
    },
    theme: {
      type: "string",
      title: "Theme",
      enum: ["light", "dark", "system"],
    },
  },
};
