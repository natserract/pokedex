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
const SubTrigger = createForwardRefComponent(DropdownMenuPrimitive.SubTrigger, "SubTrigger", "focus:bg-accent data-[state=open]:bg-accent flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none", ChevronDown, "ml-auto");
const SubContent = createForwardRefComponent(DropdownMenuPrimitive.SubContent, "SubContent", "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 min-w-[8rem] overflow-hidden rounded-md border p-1 shadow-lg");
const Content = createForwardRefComponent(DropdownMenuPrimitive.Content, "Content", "bg-popover text-popover-foreground z-50 min-w-[8rem] overflow-hidden rounded-md border p-1 shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", null, null, 4);
const Item = createForwardRefComponent(DropdownMenuPrimitive.Item, "Item", "focus:bg-accent focus:text-accent-foreground relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors data-[disabled]:pointer-events-none data-[disabled]:opacity-50");
const CheckboxItem = createForwardRefComponent(DropdownMenuPrimitive.CheckboxItem, "CheckboxItem", "focus:bg-accent focus:text-accent-foreground relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors data-[disabled]:pointer-events-none data-[disabled]:opacity-50", Check, "absolute left-2 flex h-3.5 w-3.5 items-center justify-center");
const RadioItem = createForwardRefComponent(DropdownMenuPrimitive.RadioItem, "RadioItem", "focus:bg-accent focus:text-accent-foreground relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors data-[disabled]:pointer-events-none data-[disabled]:opacity-50", Dot, "absolute left-2 flex h-3.5 w-3.5 items-center justify-center");
const Label = createForwardRefComponent(DropdownMenuPrimitive.Label, "Label", "px-2 py-1.5 text-sm font-semibold");
const Separator = createForwardRefComponent(DropdownMenuPrimitive.Separator, "Separator", "bg-muted -mx-1 my-1 h-px");

// Shortcut Component
const Shortcut = ({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) => (
  <span className={cn("ml-auto text-xs tracking-widest opacity-60", className)} {...props} />
);
Shortcut.displayName = "Shortcut";

// Helper Function to Create Forward Ref Components
function createForwardRefComponent(Component, displayName, baseClassName, IconComponent = null, iconClassName = null, defaultSideOffset = null) {
  const ForwardRefComponent = React.forwardRef(
    ({ className, inset, children, sideOffset = defaultSideOffset, ...props }, ref) => (
      <Component
        ref={ref}
        className={cn(baseClassName, inset && "pl-8", className)}
        sideOffset={sideOffset}
        {...props}
      >
        {children}
        {IconComponent && <IconComponent size={16} className={iconClassName} />}
      </Component>
    )
  );
  ForwardRefComponent.displayName = displayName;
  return ForwardRefComponent;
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