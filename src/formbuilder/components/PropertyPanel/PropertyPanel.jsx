import React from "react";
import HeaderProperties from "./components/HeaderProperties";
import ButtonProperties from "./components/ButtonProperties";
import RadioProperties from "./components/RadioProperties";
import SelectProperties from "./components/SelectProperties";
import CheckboxProperties from "./components/CheckboxProperties";
import DividerProperties from "./components/DividerProperties";
import DateProperties from "./components/DateProperties";
import LabelProperties from "./components/LabelProperties";
import DefaultProperties from "./components/DefaultProperties";

const PropertyPanel = ({ selectedComponent, onUpdateComponent }) => {
  if (!selectedComponent) return null;

  const updateProperty = (key, value) => {
    onUpdateComponent(selectedComponent.id, { [key]: value });
  };

  const renderProperties = () => {
    switch (selectedComponent.type) {
      case "header":
        return (
          <HeaderProperties
            component={selectedComponent}
            onUpdate={updateProperty}
          />
        );
      case "button":
        return (
          <ButtonProperties
            component={selectedComponent}
            onUpdate={updateProperty}
          />
        );
      case "radio":
        return (
          <RadioProperties
            component={selectedComponent}
            onUpdate={updateProperty}
          />
        );
      case "select":
        return (
          <SelectProperties
            component={selectedComponent}
            onUpdate={updateProperty}
          />
        );
      case "checkbox":
        return (
          <CheckboxProperties
            component={selectedComponent}
            onUpdate={updateProperty}
          />
        );
      case "divider":
        return (
          <DividerProperties
            component={selectedComponent}
            onUpdate={updateProperty}
          />
        );
      case "date":
        return (
          <DateProperties
            component={selectedComponent}
            onUpdate={updateProperty}
          />
        );
      case "label":
        return (
          <LabelProperties
            component={selectedComponent}
            onUpdate={updateProperty}
          />
        );
      default:
        return (
          <DefaultProperties
            component={selectedComponent}
            onUpdate={updateProperty}
          />
        );
    }
  };

  return (
    <div className="w-64 bg-white p-4">
      <h2 className="text-lg font-semibold mb-4">Properties</h2>
      {renderProperties()}
    </div>
  );
};

export default PropertyPanel;
