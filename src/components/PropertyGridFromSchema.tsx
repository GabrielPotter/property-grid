/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
import {
    TextField,
    Typography,
    Select,
    MenuItem,
    FormControl,
    InputLabel,
    Switch,
    FormControlLabel,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    Box,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

// ----- Típusok -----

export type JSONSchemaProperty = StringSchema | NumberSchema | BooleanSchema | ObjectSchema;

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

export type JSONSchemaType = ObjectSchema;

// ----- Props -----

interface PropertyGridFromSchemaProps<T extends Record<string, any>> {
    schema: JSONSchemaType;
    data: T;
    onChange: (updated: T) => void;
    level?: number;
}

// ----- Fő komponens -----

export function PropertyGridFromSchema<T extends Record<string, any>>({
    schema,
    data,
    onChange,
    level = 0,
}: PropertyGridFromSchemaProps<T>) {
    const handleFieldChange = (key: string, value: any) => {
        onChange({ ...data, [key]: value });
    };

    const renderField = (key: string, property: JSONSchemaProperty) => {
        const value = data?.[key as keyof T];

        switch (property.type) {
            case "string":
                if (property.enum) {
                    return (
                        <FormControl fullWidth size="small">
                            <InputLabel>{property.title || key}</InputLabel>
                            <Select
                                value={value}
                                label={property.title || key}
                                onChange={(e) => handleFieldChange(key, e.target.value)}
                            >
                                {property.enum.map((opt: string) => (
                                    <MenuItem key={opt} value={opt}>
                                        {opt}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    );
                }
                return (
                    <TextField
                        fullWidth
                        variant="outlined"
                        size="small"
                        label={property.title || key}
                        value={value ?? ""}
                        onChange={(e) => handleFieldChange(key, e.target.value)}
                    />
                );

            case "number":
                return (
                    <TextField
                        fullWidth
                        variant="outlined"
                        size="small"
                        type="number"
                        label={property.title || key}
                        value={value ?? ""}
                        onChange={(e) => handleFieldChange(key, parseFloat(e.target.value))}
                    />
                );

            case "boolean":
                return (
                    <FormControlLabel
                        label={property.title || key}
                        control={
                            <Switch
                                checked={Boolean(value)}
                                onChange={(e) => handleFieldChange(key, e.target.checked)}
                            />
                        }
                    />
                );

            case "object":
                return (
                    <NestedObjectEditor
                        key={key}
                        title={property.title || key}
                        schema={property}
                        data={value || {}}
                        onChange={(updatedObj) => handleFieldChange(key, updatedObj)}
                        level={level + 1}
                    />
                );

            default:
                return null;
        }
    };

    return (
        <Box sx={{ pl: level * 2 }}>
            {Object.entries(schema.properties || {}).map(([key, prop]) => (
                <Box key={key} sx={{ mb: 2 }}>
                    {renderField(key, prop)}
                </Box>
            ))}
        </Box>
    );
}

// ----- Beágyazott objektum szerkesztő -----

type NestedEditorProps = {
    title: string;
    schema: ObjectSchema;
    data: Record<string, any>;
    onChange: (updated: Record<string, any>) => void;
    level: number;
};

const NestedObjectEditor: React.FC<NestedEditorProps> = ({ title, schema, data, onChange, level }) => {
    const [expanded, setExpanded] = useState(true);

    return (
        <Accordion
            expanded={expanded}
            onChange={() => setExpanded((prev) => !prev)}
            disableGutters
            sx={{
                width: "100%",
                boxSizing: "border-box",
                backgroundColor: "#f9f9f9",
            }}
        >
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography variant="subtitle1">{title}</Typography>
            </AccordionSummary>
            <AccordionDetails>
                <Box sx={{ pl: level * 2 }}>
                    <PropertyGridFromSchema schema={schema} data={data} onChange={onChange} level={level} />
                </Box>
            </AccordionDetails>
        </Accordion>
    );
};
