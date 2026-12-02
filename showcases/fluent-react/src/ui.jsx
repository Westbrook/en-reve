import React, { useState } from "react";
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  Avatar as FluentAvatar,
  Badge as FluentBadge,
  Breadcrumb,
  BreadcrumbButton,
  BreadcrumbDivider,
  BreadcrumbItem,
  Button as FluentButton,
  Card as FluentCard,
  Checkbox,
  Combobox,
  Dialog as FluentDialog,
  DialogActions,
  DialogBody,
  DialogContent,
  DialogSurface,
  DialogTitle,
  DrawerBody,
  DrawerHeader,
  DrawerHeaderTitle,
  Field,
  FluentProvider,
  Input as FluentInput,
  Link as FluentLink,
  Menu as FluentMenu,
  MenuButton,
  MenuItem,
  MenuList,
  MenuPopover,
  MenuTrigger,
  Option,
  OverlayDrawer,
  Popover as FluentPopover,
  PopoverSurface,
  PopoverTrigger,
  ProgressBar,
  Radio as FluentRadio,
  RadioGroup,
  Rating as FluentRating,
  Select as FluentSelect,
  Slider as FluentSlider,
  SpinButton,
  Switch as FluentSwitch,
  Tab,
  TabList,
  Textarea,
  webLightTheme,
} from "@fluentui/react-components";
export const libraryName = "Fluent 2 React";
export const Provider = ({ children }) => (
  <FluentProvider theme={webLightTheme}>
    <div
      style={{
        "--art-accent": "var(--colorBrandBackground)",
        "--art-surface": "var(--colorNeutralBackground3)",
      }}
    >
      {children}
    </div>
  </FluentProvider>
);
export const Card = ({ children }) => <FluentCard size="large">{children}</FluentCard>;
export const Button = ({ secondary, ...p }) => (
  <FluentButton appearance={secondary ? "secondary" : "primary"} {...p} />
);
export function Input({ label, multiline, onChange, required, ...p }) {
  return (
    <Field label={label} required={required}>
      {multiline ? (
        <Textarea {...p} onChange={(_, d) => onChange?.(d.value)} />
      ) : (
        <FluentInput {...p} onChange={(_, d) => onChange?.(d.value)} />
      )}
    </Field>
  );
}
export const Check = ({ onChange, ...p }) => (
  <Checkbox {...p} onChange={(_, d) => onChange?.(!!d.checked)} />
);
export const Switch = ({ onChange, ...p }) => (
  <FluentSwitch {...p} onChange={(_, d) => onChange?.(d.checked)} />
);
export const Badge = FluentBadge;
export const Avatar = FluentAvatar;
export const Select = ({ label, options, onChange, ...p }) => (
  <Field label={label}>
    <FluentSelect {...p} onChange={(_, d) => onChange?.(d.value)}>
      {options.map((x) => (
        <option key={x}>{x}</option>
      ))}
    </FluentSelect>
  </Field>
);
export function Combo({ label, options, value, onChange }) {
  return (
    <Field label={label}>
      <Combobox
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onOptionSelect={(_, d) => onChange(d.optionValue || "")}
      >
        {options
          .filter(
            (x) =>
              !value ||
              x.toLowerCase().includes(value.toLowerCase()) ||
              options.includes(value),
          )
          .map((x) => (
            <Option key={x} value={x}>
              {x}
            </Option>
          ))}
      </Combobox>
    </Field>
  );
}
export function Tabs({ label, items }) {
  const [selected, setSelected] = useState(items[0].id);
  return (
    <>
      <TabList
        aria-label={label}
        selectedValue={selected}
        onTabSelect={(_, d) => setSelected(d.value)}
      >
        {items.map((x) => (
          <Tab value={x.id} key={x.id}>
            {x.label}
          </Tab>
        ))}
      </TabList>
      <div role="tabpanel">{items.find((x) => x.id === selected).content}</div>
    </>
  );
}
export const Disclosure = ({ label, children }) => (
  <Accordion collapsible>
    <AccordionItem value="review">
      <AccordionHeader>{label}</AccordionHeader>
      <AccordionPanel>{children}</AccordionPanel>
    </AccordionItem>
  </Accordion>
);
export const Progress = ({ label, ...p }) => (
  <ProgressBar {...p} aria-label={label} />
);
export const Slider = ({ label, onChange, ...p }) => (
  <Field label={label}>
    <FluentSlider {...p} onChange={(_, d) => onChange(d.value)} />
  </Field>
);
export const Number = ({ label, onChange, ...p }) => (
  <Field label={label}>
    <SpinButton
      {...p}
      onChange={(_, d) => {
        if (d.value !== null) onChange(d.value);
      }}
    />
  </Field>
);
export const Date = (p) => <Input {...p} type="date" />;
export const Color = (p) => <Input {...p} type="color" />;
export const Rating = ({ label, onChange, ...p }) => (
  <FluentRating {...p} aria-label={label} onChange={(_, d) => onChange(d.value)} />
);
export const Segments = ({ label, value, onChange, options }) => (
  <TabList
    aria-label={label}
    selectedValue={value}
    onTabSelect={(_, d) => onChange(d.value)}
  >
    {options.map((x) => (
      <Tab key={x} value={x}>
        {x}
      </Tab>
    ))}
  </TabList>
);
export const Radio = ({ label, options, ...p }) => (
  <RadioGroup {...p} aria-label={label}>
    {options.map((x) => (
      <FluentRadio key={x} value={x} label={x} />
    ))}
  </RadioGroup>
);
export const Dialog = ({ open, onOpenChange, title, children }) => (
  <FluentDialog open={open} onOpenChange={(_, d) => onOpenChange(d.open)}>
    {open && (
      <DialogSurface>
        <DialogBody>
          <DialogTitle>{title}</DialogTitle>
          <DialogContent>
            <div className="stack">{children}</div>
          </DialogContent>
          <DialogActions>
            <FluentButton onClick={() => onOpenChange(false)}>Close</FluentButton>
          </DialogActions>
        </DialogBody>
      </DialogSurface>
    )}
  </FluentDialog>
);
export const Drawer = ({ open, onOpenChange, title, children }) => (
  <OverlayDrawer
    open={open}
    onOpenChange={(_, d) => onOpenChange(d.open)}
    position="end"
  >
    {open && (
      <>
        <DrawerHeader>
          <DrawerHeaderTitle
            action={<FluentButton onClick={() => onOpenChange(false)}>Close</FluentButton>}
          >
            {title}
          </DrawerHeaderTitle>
        </DrawerHeader>
        <DrawerBody>
          <div className="stack">{children}</div>
        </DrawerBody>
      </>
    )}
  </OverlayDrawer>
);
export const Menu = ({ label, items }) => (
  <FluentMenu>
    <MenuTrigger disableButtonEnhancement>
      <MenuButton>{label}</MenuButton>
    </MenuTrigger>
    <MenuPopover>
      <MenuList>
        {items.map((x) => (
          <MenuItem key={x.label} onClick={x.action}>
            {x.label}
          </MenuItem>
        ))}
      </MenuList>
    </MenuPopover>
  </FluentMenu>
);
export const Popover = ({ label, children }) => (
  <FluentPopover>
    <PopoverTrigger disableButtonEnhancement>
      <FluentButton>{label}</FluentButton>
    </PopoverTrigger>
    <PopoverSurface>
      <div className="stack" style={{ maxWidth: 300 }}>
        {children}
      </div>
    </PopoverSurface>
  </FluentPopover>
);
export const Breadcrumbs = ({ items }) => (
  <Breadcrumb aria-label="Current study path">
    {items.map(([label, href], i) => (
      <React.Fragment key={label}>
        {i > 0 && <BreadcrumbDivider />}
        <BreadcrumbItem>
          {href ? (
            <BreadcrumbButton as="a" href={href}>
              {label}
            </BreadcrumbButton>
          ) : (
            label
          )}
        </BreadcrumbItem>
      </React.Fragment>
    ))}
  </Breadcrumb>
);

export const Link = FluentLink;
