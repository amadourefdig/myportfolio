interface ItemPosition {
  element: HTMLElement;
  baseLeft: number;
  left: number;
  width: number;
  gapAfter: number;
}

export function createProjectCarouselTrack(
  viewport: HTMLElement,
  list: HTMLElement,
  elements: HTMLElement[],
) {
  let positions: ItemPosition[] = [];

  const applyPosition = (item: ItemPosition) => {
    item.element.style.transform = `translate3d(${item.left - item.baseLeft}px, 0, 0)`;
  };

  const wrapItems = () => {
    for (let index = 0; index < positions.length; index += 1) {
      const item = positions[index];
      if (!item || item.left + item.width >= 0) continue;

      const previousItem = positions[(index - 1 + positions.length) % positions.length];
      if (previousItem) {
        item.left = previousItem.left + previousItem.width + previousItem.gapAfter;
      }
    }

    for (let index = positions.length - 1; index >= 0; index -= 1) {
      const item = positions[index];
      if (!item || item.left <= viewport.clientWidth) continue;

      const nextItem = positions[(index + 1) % positions.length];
      if (nextItem) {
        item.left = nextItem.left - item.width - item.gapAfter;
      }
    }

    positions.forEach(applyPosition);
  };

  const moveItems = (distance: number) => {
    positions.forEach((item) => {
      item.left += distance;
    });
    wrapItems();
  };

  const measureItems = (applyTransforms: boolean) => {
    elements.forEach((element) => element.style.removeProperty("transform"));
    const viewportBounds = viewport.getBoundingClientRect();
    const listStyle = window.getComputedStyle(list);
    const paddingLeft = Number.parseFloat(listStyle.paddingLeft) || 0;
    const paddingRight = Number.parseFloat(listStyle.paddingRight) || 0;
    const gap = Number.parseFloat(listStyle.columnGap) || 0;
    const baseLefts = elements.map(
      (element) => element.getBoundingClientRect().left - viewportBounds.left,
    );
    const widths = elements.map((element) => element.getBoundingClientRect().width);
    const totalWidth = widths.reduce((total, width) => total + width, 0)
      + gap * (elements.length - 1)
      + paddingLeft
      + paddingRight;
    const fitsViewport = totalWidth <= viewport.clientWidth;
    const contentWidth = viewport.clientWidth - paddingLeft - paddingRight;
    const slotWidth = contentWidth / elements.length;
    const lefts = fitsViewport
      ? widths.map((width, index) => (
        paddingLeft + index * slotWidth + (slotWidth - width) / 2
      ))
      : baseLefts;

    positions = elements.map((element, index) => {
      const nextIndex = (index + 1) % elements.length;
      const nextLeft = lefts[nextIndex] + (nextIndex === 0 ? viewport.clientWidth : 0);
      const gapAfter = fitsViewport
        ? nextLeft - lefts[index] - widths[index]
        : index < elements.length - 1
          ? Math.max(0, baseLefts[index + 1] - baseLefts[index] - widths[index])
          : gap;

      return {
        element,
        baseLeft: baseLefts[index],
        left: lefts[index],
        width: widths[index],
        gapAfter,
      };
    });

    if (applyTransforms) positions.forEach(applyPosition);
  };

  const revealItem = (item: HTMLElement) => {
    const currentItem = positions.find((position) => position.element === item);
    if (!currentItem) return;

    const viewportBounds = viewport.getBoundingClientRect();
    const itemBounds = item.getBoundingClientRect();
    const offset = itemBounds.left < viewportBounds.left
      ? viewportBounds.left - itemBounds.left
      : itemBounds.right > viewportBounds.right
        ? viewportBounds.right - itemBounds.right
        : 0;

    positions.forEach((position) => {
      position.left += offset;
      applyPosition(position);
    });
  };

  return {
    measure: measureItems,
    moveBy: moveItems,
    reveal: revealItem,
  };
}
