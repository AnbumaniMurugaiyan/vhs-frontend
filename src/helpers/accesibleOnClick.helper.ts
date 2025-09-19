export const filterKeyTrigger = (handler: (e: React.KeyboardEvent) => void) => {
  return (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      handler(e);
    }
  };
};

export const accessibleOnClick = (
  handler: (e: React.KeyboardEvent | React.MouseEvent) => void,
  tabIndex?: number,
) => {
  return {
    role: 'button',
    tabIndex: tabIndex ?? 0,
    onKeyDown: (e: React.KeyboardEvent) => {
      e.stopPropagation(); // Stop event propagation
      filterKeyTrigger(handler)(e);
    },
    onClick: (e: React.MouseEvent) => {
      e.stopPropagation(); // Stop event propagation
      handler(e);
    },
  };
};

export const accessibleHover = (
  onHover: (e: React.KeyboardEvent | React.MouseEvent) => void,
  onLeave: (e: React.KeyboardEvent | React.MouseEvent) => void,
  tabIndex?: number,
) => {
  return {
    role: 'button',
    tabIndex: tabIndex ?? 0,
    onKeyDown: (e: React.KeyboardEvent) => {
      e.stopPropagation(); // Stop event propagation
      filterKeyTrigger(onHover)(e);
    },
    onKeyUp: (e: React.KeyboardEvent) => {
      e.stopPropagation(); // Stop event propagation
      filterKeyTrigger(onLeave)(e);
    },
    onMouseOver: (e: React.MouseEvent) => {
      e.stopPropagation(); // Stop event propagation
      onHover(e);
    },
    onMouseOut: (e: React.MouseEvent) => {
      e.stopPropagation(); // Stop event propagation
      onLeave(e);
    },
  };
};

export const accessibleOnDoubleClick = (
  handler: (e: React.KeyboardEvent | React.MouseEvent) => void,
  tabIndex?: number,
) => {
  return {
    role: 'button',
    tabIndex: tabIndex ?? 0,
    onKeyDown: (e: React.KeyboardEvent) => {
      e.stopPropagation(); // Stop event propagation
      if (e.key === 'Enter' || e.key === ' ') {
        handler(e);
      }
    },
    onDoubleClick: (e: React.MouseEvent) => {
      e.stopPropagation(); // Stop event propagation
      handler(e);
    },
  };
};
