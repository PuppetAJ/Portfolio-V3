'use client';

import {
  cloneElement,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useState,
} from 'react';
import { FiX } from 'react-icons/fi';
import { createPortal } from 'react-dom';
import { cn } from '../../lib/utils';

const SheetContext = createContext(null);

function useSheet() {
  const ctx = useContext(SheetContext);
  if (!ctx) throw new Error('Sheet components must be used within <Sheet>');
  return ctx;
}

function Sheet({ open: openProp, onOpenChange, children }) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const controlled = openProp !== undefined;
  const open = controlled ? openProp : uncontrolledOpen;

  const setOpen = useCallback(
    (next) => {
      if (!controlled) setUncontrolledOpen(next);
      onOpenChange?.(next);
    },
    [controlled, onOpenChange]
  );

  const titleId = useId();
  const descriptionId = useId();
  const value = useMemo(
    () => ({ open, setOpen, titleId, descriptionId }),
    [open, setOpen, titleId, descriptionId]
  );

  return (
    <SheetContext.Provider value={value}>{children}</SheetContext.Provider>
  );
}

function SheetTrigger({ asChild = false, children, ...props }) {
  const { open, setOpen } = useSheet();

  const triggerProps = {
    ...props,
    type: children?.props?.type ?? 'button',
    'aria-expanded': open,
    onClick: (event) => {
      children?.props?.onClick?.(event);
      props.onClick?.(event);
      if (!event.defaultPrevented) setOpen(true);
    },
  };

  if (asChild && children) {
    return cloneElement(children, triggerProps);
  }

  return <button {...triggerProps}>{children}</button>;
}

function SheetClose({ asChild = false, children, ...props }) {
  const { setOpen } = useSheet();

  const closeProps = {
    ...props,
    onClick: (event) => {
      children?.props?.onClick?.(event);
      props.onClick?.(event);
      if (!event.defaultPrevented) setOpen(false);
    },
  };

  if (asChild && children) {
    return cloneElement(children, closeProps);
  }

  return (
    <button type="button" {...closeProps}>
      {children}
    </button>
  );
}

function SheetContent({
  side = 'left',
  className,
  children,
  showCloseButton = true,
}) {
  const { open, setOpen, titleId, descriptionId } = useSheet();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [open, setOpen]);

  if (!mounted || !open) return null;

  return createPortal(
    <div className="site-sheet" data-side={side}>
      <button
        type="button"
        className="site-sheet__overlay"
        data-state="open"
        aria-label="Close menu"
        onClick={() => setOpen(false)}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        data-side={side}
        data-state="open"
        className={cn('site-sheet__content', className)}
      >
        {children}
        {showCloseButton ? (
          <button
            type="button"
            className="site-sheet__close"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          >
            <FiX aria-hidden="true" />
          </button>
        ) : null}
      </div>
    </div>,
    document.body
  );
}

function SheetHeader({ className, ...props }) {
  return <div className={cn('site-sheet__header', className)} {...props} />;
}

function SheetTitle({ className, ...props }) {
  const { titleId } = useSheet();
  return (
    <h2
      id={titleId}
      className={cn('site-sheet__title', className)}
      {...props}
    />
  );
}

function SheetDescription({ className, ...props }) {
  const { descriptionId } = useSheet();
  return (
    <p
      id={descriptionId}
      className={cn('site-sheet__description', className)}
      {...props}
    />
  );
}

export {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
};
