# @gabrielpotter/property-grid

A React and MUI property grid for editing values described by a practical JSON Schema subset, including nested objects and arrays.

## Install

```bash
npm install @gabrielpotter/property-grid
```

The package expects React and MUI to be installed in the host app:

```bash
npm install react react-dom @mui/material @mui/icons-material @emotion/react @emotion/styled
```

## Usage

```tsx
import { useState } from "react";
import {
  PropertyGrid,
  generateDefaultDataFromSchema,
  type JSONSchema,
} from "@gabrielpotter/property-grid";

const schema: JSONSchema = {
  title: "Settings",
  type: "object",
  required: ["title"],
  properties: {
    title: { type: "string", title: "Title" },
    width: { type: "integer", title: "Width", default: 1280 },
    resizable: { type: "boolean", title: "Resizable", default: true },
    tags: {
      type: "array",
      title: "Tags",
      items: { type: "string", title: "Tag" },
      default: ["demo"],
    },
  },
};

export function SettingsEditor() {
  const [value, setValue] = useState(() => generateDefaultDataFromSchema(schema));

  return (
    <PropertyGrid
      schema={schema}
      value={value}
      onChange={setValue}
      dense
    />
  );
}
```

## Supported Schema Features

- `object` with `properties` and `required`
- `array` with `items`
- `string`, `number`, `integer`, `boolean`, `null`
- primitive `enum`
- `title`, `description`, and `default`

## Development

```bash
npm install
npm run dev
npm run build
npm run lint
```
