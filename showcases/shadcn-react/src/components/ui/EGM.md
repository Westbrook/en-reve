# shadcn-react UI Primitives (`showcases/shadcn-react/src/components/ui`)

## Overview
Reusable shadcn/ui React components built on `@base-ui/react` primitives, `class-variance-authority` (`cva`), and `lucide-react` icons for the isolated `shadcn-react` comparison showcase. Each component attaches `data-slot` attributes for Tailwind styling hooks.

## Interface
- `[accordion.tsx:Accordion]`, `[accordion.tsx:AccordionItem]`, `[accordion.tsx:AccordionTrigger]`, `[accordion.tsx:AccordionContent]` — Base UI accordion wrappers (`data-slot="accordion*"`).
- `[avatar.tsx:Avatar]`, `[avatar.tsx:AvatarImage]`, `[avatar.tsx:AvatarFallback]`, `[avatar.tsx:AvatarBadge]`, `[avatar.tsx:AvatarGroup]`, `[avatar.tsx:AvatarGroupCount]` — Avatar primitives with `size?: "default" | "sm" | "lg"`.
- `[badge.tsx:Badge]`, `[badge.tsx:badgeVariants]` — Polymorphic badge via `@base-ui/react/use-render` with `variant` CVA config.
- `[breadcrumb.tsx:Breadcrumb]`, `[breadcrumb.tsx:BreadcrumbList]`, `[breadcrumb.tsx:BreadcrumbItem]`, `[breadcrumb.tsx:BreadcrumbLink]`, `[breadcrumb.tsx:BreadcrumbPage]`, `[breadcrumb.tsx:BreadcrumbSeparator]`, `[breadcrumb.tsx:BreadcrumbEllipsis]` — Breadcrumb navigation primitives.
- `[button.tsx:Button]`, `[button.tsx:buttonVariants]` — Base UI button wrapper with `variant` and `size` CVA config.
- `[card.tsx:Card]`, `[card.tsx:CardHeader]`, `[card.tsx:CardTitle]`, `[card.tsx:CardDescription]`, `[card.tsx:CardAction]`, `[card.tsx:CardContent]`, `[card.tsx:CardFooter]` — Card layout primitives (`size?: "default" | "sm"`).
- `[checkbox.tsx:Checkbox]` — Base UI checkbox with `CheckIcon` indicator.
- `[combobox.tsx:Combobox]`, `[combobox.tsx:ComboboxValue]`, `[combobox.tsx:ComboboxTrigger]`, `[combobox.tsx:ComboboxInput]`, `[combobox.tsx:ComboboxContent]`, `[combobox.tsx:ComboboxList]`, `[combobox.tsx:ComboboxItem]`, `[combobox.tsx:ComboboxGroup]`, `[combobox.tsx:ComboboxLabel]`, `[combobox.tsx:ComboboxCollection]`, `[combobox.tsx:ComboboxEmpty]`, `[combobox.tsx:ComboboxSeparator]`, `[combobox.tsx:ComboboxChips]`, `[combobox.tsx:ComboboxChip]`, `[combobox.tsx:ComboboxChipsInput]`, `[combobox.tsx:useComboboxAnchor]` — Base UI combobox primitives, chips support, and anchor ref hook.
- `[dialog.tsx:Dialog]`, `[dialog.tsx:DialogTrigger]`, `[dialog.tsx:DialogPortal]`, `[dialog.tsx:DialogClose]`, `[dialog.tsx:DialogOverlay]`, `[dialog.tsx:DialogContent]`, `[dialog.tsx:DialogHeader]`, `[dialog.tsx:DialogFooter]`, `[dialog.tsx:DialogTitle]`, `[dialog.tsx:DialogDescription]` — Base UI modal dialog primitives.
- `[dropdown-menu.tsx:DropdownMenu]`, `[dropdown-menu.tsx:DropdownMenuPortal]`, `[dropdown-menu.tsx:DropdownMenuTrigger]`, `[dropdown-menu.tsx:DropdownMenuContent]`, `[dropdown-menu.tsx:DropdownMenuGroup]`, `[dropdown-menu.tsx:DropdownMenuLabel]`, `[dropdown-menu.tsx:DropdownMenuItem]`, `[dropdown-menu.tsx:DropdownMenuCheckboxItem]`, `[dropdown-menu.tsx:DropdownMenuRadioGroup]`, `[dropdown-menu.tsx:DropdownMenuRadioItem]`, `[dropdown-menu.tsx:DropdownMenuSeparator]`, `[dropdown-menu.tsx:DropdownMenuShortcut]`, `[dropdown-menu.tsx:DropdownMenuSub]`, `[dropdown-menu.tsx:DropdownMenuSubTrigger]`, `[dropdown-menu.tsx:DropdownMenuSubContent]` — Base UI menu and submenu primitives.
- `[input-group.tsx:InputGroup]`, `[input-group.tsx:InputGroupAddon]`, `[input-group.tsx:InputGroupButton]`, `[input-group.tsx:InputGroupText]`, `[input-group.tsx:InputGroupInput]`, `[input-group.tsx:InputGroupTextarea]` — Grouped input container, addons, and control wrappers.
- `[input.tsx:Input]` — Base UI input wrapper (`data-slot="input"`).
- `[label.tsx:Label]` — Native `<label>` wrapper (`data-slot="label"`).
- `[popover.tsx:Popover]`, `[popover.tsx:PopoverTrigger]`, `[popover.tsx:PopoverContent]`, `[popover.tsx:PopoverHeader]`, `[popover.tsx:PopoverTitle]`, `[popover.tsx:PopoverDescription]` — Base UI popover primitives.
- `[progress.tsx:Progress]`, `[progress.tsx:ProgressTrack]`, `[progress.tsx:ProgressIndicator]`, `[progress.tsx:ProgressLabel]`, `[progress.tsx:ProgressValue]` — Base UI progress bar primitives.
- `[radio-group.tsx:RadioGroup]`, `[radio-group.tsx:RadioGroupItem]` — Base UI radio group and item primitives.
- `[select.tsx:Select]`, `[select.tsx:SelectGroup]`, `[select.tsx:SelectValue]`, `[select.tsx:SelectTrigger]`, `[select.tsx:SelectContent]`, `[select.tsx:SelectLabel]`, `[select.tsx:SelectItem]`, `[select.tsx:SelectSeparator]`, `[select.tsx:SelectScrollUpButton]`, `[select.tsx:SelectScrollDownButton]` — Base UI select primitives.
- `[sheet.tsx:Sheet]`, `[sheet.tsx:SheetTrigger]`, `[sheet.tsx:SheetClose]`, `[sheet.tsx:SheetContent]`, `[sheet.tsx:SheetHeader]`, `[sheet.tsx:SheetFooter]`, `[sheet.tsx:SheetTitle]`, `[sheet.tsx:SheetDescription]` — Base UI dialog-backed slide-over sheet (`side?: "top" | "right" | "bottom" | "left"`).
- `[slider.tsx:Slider]` — Base UI slider wrapper (`min=0`, `max=100`, `thumbLabel?: string`).
- `[switch.tsx:Switch]` — Base UI switch wrapper (`size?: "sm" | "default"`).
- `[tabs.tsx:Tabs]`, `[tabs.tsx:TabsList]`, `[tabs.tsx:TabsTrigger]`, `[tabs.tsx:TabsContent]`, `[tabs.tsx:tabsListVariants]` — Base UI tabs primitives and `cva` list variants.
- `[textarea.tsx:Textarea]` — Native `<textarea>` wrapper (`data-slot="textarea"`).

## Invariants
- `[accordion.tsx:AccordionTrigger]` Always wraps `AccordionPrimitive.Trigger` inside `AccordionPrimitive.Header`.
- `[breadcrumb.tsx:BreadcrumbPage]` Marks the active breadcrumb span with `role="link"`, `aria-disabled="true"`, and `aria-current="page"`.
- `[breadcrumb.tsx:BreadcrumbSeparator]` and `[breadcrumb.tsx:BreadcrumbEllipsis]` Set `role="presentation"` and `aria-hidden="true"`; separator falls back to `ChevronRightIcon` when `children` is nullish and ellipsis includes sr-only `"More"` text.
- `[combobox.tsx:ComboboxContent]` Sets `data-chips={!!anchor}` to adjust popup width styling when anchored to a chips container.
- `[input-group.tsx:InputGroupAddon]` Click-to-focus skips clicks inside a `button`, queries only `parentElement.querySelector("input")`, and is placed before `{...props}` so caller `onClick` overrides it.
- `[input-group.tsx:InputGroupButton]` Defaults `type` to `"button"` and `variant` to `"ghost"` to avoid accidental form submission.
- `[progress.tsx:Progress]` Always renders `<ProgressTrack><ProgressIndicator /></ProgressTrack>` after `{children}` inside `Progress.Root`.
- `[select.tsx:SelectContent]` Always wraps children in `SelectPrimitive.List` flanked by `SelectScrollUpButton` and `SelectScrollDownButton` inside `SelectPrimitive.Portal > SelectPrimitive.Positioner > SelectPrimitive.Popup`.
- `[sheet.tsx:SheetContent]` Renders a close `Button` (`variant="ghost"`, `size="icon-sm"`) with `XIcon` and sr-only `"Close"` text when `showCloseButton` is true (default `true`).
- `[slider.tsx:_values]` Derives thumb count from `Array.isArray(value) ? value : Array.isArray(defaultValue) ? defaultValue : [min, max]`, rendering one `Slider.Thumb` per entry with `aria-label={thumbLabel}` and fixed `thumbAlignment="edge"`.
- `[tabs.tsx:Tabs]` Destructures `orientation` (default `"horizontal"`) onto `data-orientation={orientation}` without forwarding `orientation` to `TabsPrimitive.Root`.

## Side Effects
- `[combobox.tsx:ComboboxContent]`, `[dialog.tsx:DialogContent]`, `[dropdown-menu.tsx:DropdownMenuContent]`, `[popover.tsx:PopoverContent]`, `[select.tsx:SelectContent]`, `[sheet.tsx:SheetContent]` Mount popup/overlay subtrees into DOM portals via `@base-ui/react` Portal primitives.
- `[input-group.tsx:InputGroupAddon]` Imperatively calls `e.currentTarget.parentElement?.querySelector("input")?.focus()` on non-button clicks.

## Verification
- Run: `npm run build` (from `showcases/shadcn-react`)
