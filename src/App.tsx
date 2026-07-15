import React, { useState } from "react";
import {
  PropertyGridFromSchema,
  type JSONSchemaType,
} from "./components/PropertyGridFromSchema";
import complexSchema from "./schema/complexSchema.json";
import { generateDefaultDataFromSchema } from "./utils/generateDefaults";

const schema = complexSchema as JSONSchemaType;

const App: React.FC = () => {
  const [formData, setFormData] = useState(() => generateDefaultDataFromSchema(schema));

  return (
    <div style={{ padding: 20 }}>
      <PropertyGridFromSchema
        schema={schema}
        data={formData}
        onChange={setFormData}
      />
      <pre>{JSON.stringify(formData, null, 2)}</pre>
    </div>
  );
};

export default App;
