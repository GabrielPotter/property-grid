import React, { useState } from "react";
import { PropertyGrid, type JSONSchema } from "./index";
import complexSchema from "./schema/complexSchema.json";
import { generateDefaultDataFromSchema } from "./index";

const schema = complexSchema as JSONSchema;

const App: React.FC = () => {
  const [formData, setFormData] = useState(() => generateDefaultDataFromSchema(schema));

  return (
    <div style={{ padding: 20 }}>
      <PropertyGrid
        schema={schema}
        value={formData}
        onChange={setFormData}
        dense
      />
      <pre>{JSON.stringify(formData, null, 2)}</pre>
    </div>
  );
};

export default App;
