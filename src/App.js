import React, { useState } from "react";
import "./App.css";

const schemaOptions = [
  { label: "First Name", value: "first_name" },
  { label: "Last Name", value: "last_name" },
  { label: "Gender", value: "gender" },
  { label: "Age", value: "age" },
  { label: "Account Name", value: "account_name" },
  { label: "City", value: "city" },
  { label: "State", value: "state" },
];

function App() {
  const [showModal, setShowModal] = useState(false);
  const [segmentName, setSegmentName] = useState("");
  const [selectedSchemas, setSelectedSchemas] = useState([]);
  const [tempSchema, setTempSchema] = useState("");

  const availableOptions = schemaOptions.filter(
    (opt) => !selectedSchemas.some((sel) => sel.value === opt.value)
  );

  const handleAddSchema = () => {
    if (!tempSchema) return;
    const selected = schemaOptions.find((s) => s.value === tempSchema);
    setSelectedSchemas([...selectedSchemas, selected]);
    setTempSchema("");
  };

  const handleSchemaChange = (index, newValue) => {
    const newSchemaList = [...selectedSchemas];
    const newOption = schemaOptions.find((s) => s.value === newValue);
    newSchemaList[index] = newOption;
    setSelectedSchemas(newSchemaList);
  };

  const handleSaveSegment = async () => {
    const payload = {
      segment_name: segmentName,
      schema: selectedSchemas.map((s) => ({ [s.value]: s.label })),
    };

    await fetch("https://webhook.site/0da63949-710f-44d0-853a-99557a5e8a21", {
      method: "POST",
      headers: { "Content-Type": "application/json"},
      body: JSON.stringify(payload),
      mode:"no-cors", 
    });

    alert("Segment saved successfully!");
    setShowModal(false);
    setSegmentName("");
    setSelectedSchemas([]);
  };

  return (
    <div className="App">
      <button className="save-btn" onClick={() => setShowModal(true)}>
        Save segment
      </button> 

      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <h3>Enter the Name of the Segment</h3>
            <input
              type="text"
              placeholder="Name of the segment"
              value={segmentName}
              onChange={(e) => setSegmentName(e.target.value)}
            />

            <div className="schema-box">
              {selectedSchemas.map((schema, index) => (
                <select
                  key={index}
                  value={schema.value}
                  onChange={(e) => handleSchemaChange(index, e.target.value)}
                >
                  {schemaOptions.map((opt) => (
                    <option
                      key={opt.value}
                      value={opt.value}
                      disabled={selectedSchemas.some(
                        (s) => s.value === opt.value && s.value !== schema.value
                      )}
                    >
                      {opt.label}
                    </option>
                  ))}
                </select>
              ))}

              <select
                value={tempSchema}
                onChange={(e) => setTempSchema(e.target.value)}
              >
                <option value="">Add schema to segment</option>
                {availableOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>

              <p className="add-schema" onClick={handleAddSchema}>
                + Add new schema
             </p>
            </div>

            <div className="buttons">
              <button onClick={handleSaveSegment}>Save the Segment</button>
              <button onClick={() => setShowModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
