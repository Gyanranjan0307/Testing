import { useState } from "react";

const useDragDrop = ({ components, setComponents ,getDefaultProps,selectedComponentId }) => {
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

  const isInsideSection = selectedComponentId && 
    components.find(c => c.id === selectedComponentId)?.type === "section";

  const handleDrop = (e, targetComponent) => {
    e.preventDefault();
    e.stopPropagation();
  
    const componentType = e.dataTransfer.getData("componentType");

    // Helpers for section operations
    const getSectionById = (sectionId) => components.find(c => c.id === sectionId);

    const insertIntoSection = ({ sectionId, targetChild, position, newChild, moveChild }) => {
      setComponents(prev => prev.map(sec => {
        if (sec.id !== sectionId) return sec;
        const children = [...(sec.children || [])];

        const addChild = (child, row, columnIndex) => {
          const childWithRC = { ...child, row: row ?? 0, columnIndex: columnIndex ?? 0 };

          // If moving, remove original first
          if (!newChild && moveChild) {
            const originalIndex = children.findIndex(c => c.id === moveChild.id);
            if (originalIndex !== -1) children.splice(originalIndex, 1);
          }

          // Shift columns to the right starting from columnIndex for same row
          children.forEach(c => {
            if (c.row === childWithRC.row && c.columnIndex >= childWithRC.columnIndex) {
              c.columnIndex += 1;
            }
          });

          children.push(childWithRC);
        };

        if (targetChild) {
          const targetIdx = children.findIndex(c => c.id === targetChild.id);
          if (targetIdx === -1) return sec;

          const target = children[targetIdx];
          const targetRow = target.row ?? 0;
          const rowSiblings = children.filter(c => c.row === targetRow);

          if (position === "left" || position === "right") {
            const targetCol = target.columnIndex ?? 0;
            const newCol = position === "left" ? targetCol : targetCol + 1;
            if (rowSiblings.length < 5 || (moveChild && moveChild.row === targetRow)) {
              const childToAdd = newChild ? newChild : moveChild;
              addChild(childToAdd, targetRow, newCol);
            }
          } else if (position === "above" || position === "below") {
            // Create new row above/below target row
            const newRow = position === "below" ? targetRow + 1 : targetRow;

            // If moving, remove first, then shift rows >= newRow down by one
            if (!newChild && moveChild) {
              const originalIndex = children.findIndex(c => c.id === moveChild.id);
              if (originalIndex !== -1) children.splice(originalIndex, 1);
            }

            children.forEach(c => {
              if (c.row >= newRow) {
                c.row += 1;
              }
            });

            const childToAdd = newChild ? newChild : moveChild;
            children.push({ ...childToAdd, row: newRow, columnIndex: 0 });
          } else if (position === "center") {
            const childToAdd = newChild ? newChild : moveChild;
            children[targetIdx] = { ...childToAdd, row: target.row, columnIndex: target.columnIndex };
          }
        } else {
          // Dropping into section surface (no target child) → append to last row or create first
          const nextRow = children.length === 0 ? 0 : Math.max(...children.map(c => c.row ?? 0)) + 1;
          const childToAdd = newChild ? newChild : moveChild;
          children.push({ ...childToAdd, row: nextRow, columnIndex: 0 });
        }

        // Sort children by row, then columnIndex
        const sorted = children.sort((a, b) => (a.row - b.row) || (a.columnIndex - b.columnIndex));
        return { ...sec, children: sorted };
      }));
    };

    // 1) If target is a section child, handle internal section DnD
    if (targetComponent?.isSectionChild && targetComponent?.parentSectionId) {
      const sectionId = targetComponent.parentSectionId;
      const section = getSectionById(sectionId);
      if (!section) {
        setDraggedComponent(null);
        setDropIndicator(null);
        return;
      }

      if (componentType) {
        const newChild = {
          id: Date.now() + Math.random(),
          type: componentType,
          props: getDefaultProps(componentType),
          row: 0,
          columnIndex: 0,
        };
        insertIntoSection({
          sectionId,
          targetChild: targetComponent,
          position: dropIndicator?.position,
          newChild,
        });
      } else if (draggedComponent) {
        // Moving an existing component
        const movingIsSectionChild = draggedComponent.isSectionChild && draggedComponent.parentSectionId === sectionId;
        insertIntoSection({
          sectionId,
          targetChild: targetComponent,
          position: dropIndicator?.position,
          moveChild: { ...draggedComponent },
        });

        // Remove from original location if moving from elsewhere
        setComponents(prev => prev.map(sec => {
          if (draggedComponent.isSectionChild && sec.id === draggedComponent.parentSectionId) {
            return { ...sec, children: (sec.children || []).filter(c => c.id !== draggedComponent.id) };
          }
          return sec;
        }).filter(c => {
          // If it was a top-level component, remove it from top-level list
          if (!draggedComponent.isSectionChild) {
            return c.id !== draggedComponent.id;
          }
          return true;
        }));
      }

      setDraggedComponent(null);
      setDropIndicator(null);
      return;
    }
  
    // 2) Dropping onto section surface (inside) without a specific child target
    if ((targetComponent?.type === "section" || isInsideSection) && dropIndicator?.position === "inside") {
      const newComponent = {
        id: Date.now() + Math.random(),
        type: componentType,
        props: getDefaultProps(componentType),
        row: 0, // Default row in section
        columnIndex: 0 // Default column in section
      };

      const sectionId = isInsideSection ? selectedComponentId : targetComponent?.id;

      if (componentType) {
        if (sectionId) {
          insertIntoSection({ sectionId, newChild: newComponent });
        }
      } else if (draggedComponent) {
        if (sectionId) {
          insertIntoSection({ sectionId, moveChild: { ...draggedComponent } });
          // Remove from original location
          setComponents(prev => prev.map(sec => {
            if (draggedComponent.isSectionChild && sec.id === draggedComponent.parentSectionId) {
              return { ...sec, children: (sec.children || []).filter(c => c.id !== draggedComponent.id) };
            }
            return sec;
          }).filter(c => {
            if (!draggedComponent.isSectionChild) {
              return c.id !== draggedComponent.id;
            }
            return true;
          }));
        }
      }
      setDropIndicator(null);
      return;
    }
   
    // 3) Default canvas behavior (outside of sections)
    if (componentType) {
      const newComponent = {
        id: Date.now() + Math.random(),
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
    isInsideSection,
  };
};

export default useDragDrop;
