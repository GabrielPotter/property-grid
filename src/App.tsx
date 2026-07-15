import React, { useState } from "react";
import {
  PropertyGrid,
  generateDefaultDataFromSchema,
  type JSONSchema,
} from "./index";
import complexSchema from "./schema/complexSchema.json";

const schema = complexSchema as JSONSchema;

const App: React.FC = () => {
  const [formData, setFormData] = useState(() => generateDefaultDataFromSchema(schema));

  return (
    <main style={{ padding: 24 }}>
      <PropertyGrid
        schema={schema}
        value={formData}
        onChange={setFormData}
        dense
      />
      <pre>{JSON.stringify(formData, null, 2)}</pre>
    </main>
  );
};

export default App;
