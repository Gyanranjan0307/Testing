import { useState } from "react";

const useDragDrop = ({ components, setComponents ,getDefaultProps }) => {
  const [draggedComponent, setDraggedComponent] = useState(null);
  const [dropIndicator, setDropIndicator] = useState(null);

  const handleDragStart = (e, component, type) => {
    if (type) {
      e.dataTransfer.setData("componentType", type);
      e.dataTransfer.effectAllowed = "copy";
    } else {
      setDraggedComponent(component);
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("application/json", JSON.stringify(component));
    }

    const dragImage = e.target.cloneNode(true);
    dragImage.style.opacity = "0.5";
    document.body.appendChild(dragImage);
    e.dataTransfer.setDragImage(dragImage, 0, 0);
    setTimeout(() => document.body.removeChild(dragImage), 0);
  };

  const handleDragOver = (e, component, position) => {
    e.preventDefault();
    e.stopPropagation();

    if (!component) {
      const canvasY = e.clientY - e.currentTarget.getBoundingClientRect().top;

      const closestComponent = components.reduce((closest, current) => {
        const currentRect = document
          .getElementById(`component-${current.id}`)
          ?.getBoundingClientRect();
        if (!currentRect) return closest;

        const currentY =
          currentRect.top - e.currentTarget.getBoundingClientRect().top;
        const distance = Math.abs(currentY - canvasY);

        if (!closest || distance < closest.distance) {
          return {
            component: current,
            distance,
            position:
              canvasY > currentY + currentRect.height / 2 ? "below" : "above",
          };
        }
        return closest;
      }, null);

      if (closestComponent) {
        setDropIndicator({
          id: closestComponent.component.id,
          position: closestComponent.position,
        });
      }
      return;
    }

    setDropIndicator({
      id: component.id,
      position: position,
    });
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDropIndicator(null);
  };

  const handleDragEnd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDraggedComponent(null);
    setDropIndicator(null);
  };

  const handleDrop = (e, targetComponent) => {
    e.preventDefault();
    e.stopPropagation();

    const componentType = e.dataTransfer.getData("componentType");

    if (componentType) {
      const newComponent = {
        id: Date.now(),
        type: componentType,
        props: getDefaultProps(componentType),
      };

      if (!targetComponent) {
        setComponents([
          ...components,
          { ...newComponent, row: components.length, columnIndex: 0 },
        ]);
        setDropIndicator(null);
        return;
      }

      const targetIndex = components.findIndex(
        (c) => c.id === targetComponent.id
      );
      const targetRow = components[targetIndex].row;
      const componentsInTargetRow = components.filter(
        (c) => c.row === targetRow
      );

      switch (dropIndicator?.position) {
        case "above":
          const newRowAbove = targetRow;
          const componentsAbove = components.map((c) => ({
            ...c,
            row: c.row >= newRowAbove ? c.row + 1 : c.row,
          }));
          setComponents(
            [
              ...componentsAbove,
              { ...newComponent, row: newRowAbove, columnIndex: 0 },
            ].sort((a, b) => a.row - b.row || a.columnIndex - b.columnIndex)
          );
          break;

        case "below":
          const newRowBelow = targetRow + 1;
          const componentsBelow = components.map((c) => ({
            ...c,
            row: c.row >= newRowBelow ? c.row + 1 : c.row,
          }));
          setComponents(
            [
              ...componentsBelow,
              { ...newComponent, row: newRowBelow, columnIndex: 0 },
            ].sort((a, b) => a.row - b.row || a.columnIndex - b.columnIndex)
          );
          break;

        case "left":
        case "right":
          if (componentsInTargetRow.length < 5) {
            const newColumnIndex =
              dropIndicator.position === "left"
                ? targetComponent.columnIndex
                : targetComponent.columnIndex + 1;

            const updatedComponents = components.map((c) => {
              if (c.row === targetRow && c.columnIndex >= newColumnIndex) {
                return { ...c, columnIndex: c.columnIndex + 1 };
              }
              return c;
            });

            setComponents(
              [
                ...updatedComponents,
                {
                  ...newComponent,
                  row: targetRow,
                  columnIndex: newColumnIndex,
                },
              ].sort((a, b) => a.row - b.row || a.columnIndex - b.columnIndex)
            );
          }
          break;

        case "center":
          setComponents(
            components.map((c) =>
              c.id === targetComponent.id
                ? { ...newComponent, row: c.row, columnIndex: c.columnIndex }
                : c
            )
          );
          break;
      }
    } else if (draggedComponent) {
      const draggedIndex = components.findIndex(
        (c) => c.id === draggedComponent.id
      );
      const targetIndex = components.findIndex(
        (c) => c.id === targetComponent.id
      );

      if (draggedIndex === -1 || targetIndex === -1) return;

      const newComponents = [...components];
      const draggedComp = { ...newComponents[draggedIndex] };
      const targetComp = newComponents[targetIndex];

      switch (dropIndicator?.position) {
        case "center":
          [newComponents[draggedIndex], newComponents[targetIndex]] = [
            { ...targetComp, id: draggedComp.id },
            { ...draggedComp, id: targetComp.id },
          ];
          break;

        case "above":
        case "below":
          const newRow =
            dropIndicator.position === "below"
              ? targetComp.row + 1
              : targetComp.row;

          newComponents.splice(draggedIndex, 1);

          newComponents.forEach((c) => {
            if (c.row >= newRow) {
              c.row += 1;
            }
          });

          newComponents.push({
            ...draggedComp,
            row: newRow,
            columnIndex: 0,
          });
          break;

        case "left":
        case "right":
          const targetRow = targetComp.row;
          const componentsInTargetRow = newComponents.filter(
            (c) => c.row === targetRow
          );

          if (
            componentsInTargetRow.length < 5 ||
            draggedComp.row === targetRow
          ) {
            newComponents.splice(draggedIndex, 1);

            const newColumnIndex =
              dropIndicator.position === "left"
                ? targetComp.columnIndex
                : targetComp.columnIndex + 1;

            newComponents.forEach((c) => {
              if (c.row === targetRow && c.columnIndex >= newColumnIndex) {
                c.columnIndex += 1;
              }
            });

            newComponents.push({
              ...draggedComp,
              row: targetRow,
              columnIndex: newColumnIndex,
            });
          }
          break;
      }

      setComponents(
        newComponents.sort(
          (a, b) => a.row - b.row || a.columnIndex - b.columnIndex
        )
      );
    }

    setDraggedComponent(null);
    setDropIndicator(null);
  };


  return {
    draggedComponent,
    dropIndicator,
    setDraggedComponent,
    setDropIndicator,
    handleDragStart,
    handleDragOver,
    handleDragLeave,
    handleDragEnd,
    handleDrop,
  };
};

export default useDragDrop;
