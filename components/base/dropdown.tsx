import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import { Check, ChevronDown, Dot } from "lucide-react";
import React from "react";

import { cn } from "~/utils/cn";

// Primitive Components
const Root = DropdownMenuPrimitive.Root;
const Trigger = DropdownMenuPrimitive.Trigger;
const Group = DropdownMenuPrimitive.Group;
const Portal = DropdownMenuPrimitive.Portal;
const Sub = DropdownMenuPrimitive.Sub;
const RadioGroup = DropdownMenuPrimitive.RadioGroup;

// Forward Ref Components
const SubTrigger = createForwardRefComponent(
  DropdownMenuPrimitive.SubTrigger,
  "focus:bg-accent data-[state=open]:bg-accent flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none",
  { inset: "pl-8" },
  <ChevronDown size={16} className="ml-auto" />
);

const SubContent = createForwardRefComponent(
  DropdownMenuPrimitive.SubContent,
  "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 min-w-[8rem] overflow-hidden rounded-md border p-1 shadow-lg"
);

const Content = createForwardRefComponent(
  DropdownMenuPrimitive.Content,
  "bg-popover text-popover-foreground z-50 min-w-[8rem] overflow-hidden rounded-md border p-1 shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
  {},
  null,
  4
);

const Item = createForwardRefComponent(
  DropdownMenuPrimitive.Item,
  "focus:bg-accent focus:text-accent-foreground relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
  { inset: "pl-8" }
);

const CheckboxItem = createForwardRefComponent(
  DropdownMenuPrimitive.CheckboxItem,
  "focus:bg-accent focus:text-accent-foreground relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
  {},
  <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
    <DropdownMenuPrimitive.ItemIndicator>
      <Check size={16} />
    </DropdownMenuPrimitive.ItemIndicator>
  </span>
);

const RadioItem = createForwardRefComponent(
  DropdownMenuPrimitive.RadioItem,
  "focus:bg-accent focus:text-accent-foreground relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
  {},
  <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
    <DropdownMenuPrimitive.ItemIndicator>
      <Dot size={16} className="fill-current" />
    </DropdownMenuPrimitive.ItemIndicator>
  </span>
);

const Label = createForwardRefComponent(
  DropdownMenuPrimitive.Label,
  "px-2 py-1.5 text-sm font-semibold",
  { inset: "pl-8" }
);

const Separator = createForwardRefComponent(
  DropdownMenuPrimitive.Separator,
  "bg-muted -mx-1 my-1 h-px"
);

// Shortcut Component
const Shortcut = ({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) => (
  <span className={cn("ml-auto text-xs tracking-widest opacity-60", className)} {...props} />
);
Shortcut.displayName = "Shortcut";

// Helper Function
function createForwardRefComponent(Component, baseClassName, conditionalClasses = {}, children = null, sideOffset = null) {
  return React.forwardRef((props, ref) => {
    const { className, inset, ...rest } = props;
    const classes = cn(
      baseClassName,
      inset && conditionalClasses.inset,
      className
    );
    return (
      <Component ref={ref} className={classes} sideOffset={sideOffset} {...rest}>
        {children}
        {props.children}
      </Component>
    );
  });
}

export {
  CheckboxItem,
  Content,
  Group,
  Item,
  Label,
  Portal,
  RadioGroup,
  RadioItem,
  Root,
  Separator,
  Shortcut,
  Sub,
  SubContent,
  SubTrigger,
  Trigger,
};