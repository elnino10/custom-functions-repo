const dragAndDrop = (e, listsMap, statusMap) => {
    const dragEvent = e.target;
  const event = dragEvent || {};
  const taskMap = listsMap;
  const statusMap = statusMap;

  if (!event) return;

  if (event.destination && event.source) {
    const dest = event.destination;
    const src = event.source;

    const data = {};

    if (dest.droppableId === src.droppableId) {
      const listKey = taskMap[src.droppableId];
      const originalList = PARAMETER.App_Data[listKey] || [];

      if (src.index === dest.index) {
        return {
          ...data,
          updated: false,
        };
      }

      let list = [...originalList];
      const [removedItem] = list.splice(src.index, 1);
      const destItemBefore = list[dest.index - 1]; //item before the destination index item
      const destItemAfter = list[dest.index];

      let positionBefore = destItemBefore ? destItemBefore.position : null;
      let positionAfter = destItemAfter ? destItemAfter.position : null;

      let destinationPosition;

      if (dest.index === 0) {
        positionAfter = destItemAfter ? destItemAfter.position : null;

        if (positionAfter === null) {
          destinationPosition = 10.0;
        } else {
          destinationPosition = positionAfter + 10.0;
        }
      } else if (dest.index === list.length) {
        positionBefore = destItemBefore ? destItemBefore.position : null;

        destinationPosition = positionBefore / 2;
      } else {
        destinationPosition = (positionBefore + positionAfter) / 2;
      }

      removedItem.position = destinationPosition;
      list.splice(dest.index, 0, removedItem);

      const newDestinationList = list.map((item, i) => {
        const { index, ...restItem } = item;

        return { ...restItem, index: i };
      });

      data[listKey] = newDestinationList;

      return {
        ...data,
        updated: true,
        destinationStatus: removedItem.status,
        droppedItem: { ...list[dest.index], index: dest.index },
        destinationList: newDestinationList,
      };
    }

    const destListKey = taskMap[dest.droppableId];
    const srcListKey = taskMap[src.droppableId];
    const originalDestList = PARAMETER.App_Data[destListKey] || [];
    const originalSrcList = PARAMETER.App_Data[srcListKey] || [];
    let destList = [...originalDestList];
    let srcList = [...originalSrcList];

    const destListStatus = statusMap[destListKey];
    const srcListStatus = statusMap[srcListKey];

    const [removedItem] = srcList.splice(src.index, 1);
    removedItem.status = destListStatus;

    if (destListStatus === "completed") {
      removedItem.isCompleted = true;
      removedItem.completedAt = Date.now();
    } else {
      removedItem.isCompleted = false;
      removedItem.completedAt = null;
    }

    const destItemBefore = destList[dest.index - 1]; //item before the destination index item
    const destItemAfter = destList[dest.index];

    let positionBefore = destItemBefore ? destItemBefore.position : null;
    let positionAfter = destItemAfter ? destItemAfter.position : null;

    let destinationPosition;

    if (dest.index === 0) {
      positionAfter = destItemAfter ? destItemAfter.position : null;

      if (positionAfter === null) {
        destinationPosition = 10.0;
      } else {
        destinationPosition = positionAfter / 2;
      }
    } else if (dest.index === destList.length) {
      positionBefore = destItemBefore ? destItemBefore.position : null;

      destinationPosition = positionBefore + 10.0;
    } else {
      destinationPosition = (positionBefore + positionAfter) / 2;
    }

    removedItem.position = destinationPosition;
    destList.splice(dest.index, 0, removedItem);

    const newDestinationList = destList.map((item, i) => {
      const { index, ...restItem } = item;

      return { ...restItem, index: i };
    });

    data[destListKey] = newDestinationList;
    data[srcListKey] = srcList;

    return {
      ...data,
      updated: true,
      sourceStatus: srcListStatus,
      destinationStatus: destListStatus,
      droppedItem: { ...destList[dest.index], index: dest.index },
      destinationList: newDestinationList,
    };
  }
}