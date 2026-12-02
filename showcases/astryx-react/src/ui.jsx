import React, { useState, useId } from "react";
import { Theme } from "@astryxdesign/core/theme";
import { Avatar as AstryxAvatar } from "@astryxdesign/core/Avatar";
import { Badge as AstryxBadge } from "@astryxdesign/core/Badge";
import { BottomSheet } from "@astryxdesign/core/BottomSheet";
import { Breadcrumbs as AstryxBreadcrumbs, BreadcrumbItem } from "@astryxdesign/core/Breadcrumbs";
import { Button as AstryxButton } from "@astryxdesign/core/Button";
import { Card as AstryxCard } from "@astryxdesign/core/Card";
import { CheckboxInput } from "@astryxdesign/core/CheckboxInput";
import { Collapsible } from "@astryxdesign/core/Collapsible";
import { DateInput } from "@astryxdesign/core/DateInput";
import { Dialog as AstryxDialog } from "@astryxdesign/core/Dialog";
import { DropdownMenu } from "@astryxdesign/core/DropdownMenu";
import { Link as AstryxLink } from "@astryxdesign/core/Link";
import { NumberInput } from "@astryxdesign/core/NumberInput";
import { Popover as AstryxPopover } from "@astryxdesign/core/Popover";
import { ProgressBar } from "@astryxdesign/core/ProgressBar";
import { RadioList, RadioListItem } from "@astryxdesign/core/RadioList";
import { SegmentedControl, SegmentedControlItem } from "@astryxdesign/core/SegmentedControl";
import { Selector } from "@astryxdesign/core/Selector";
import { Slider as AstryxSlider } from "@astryxdesign/core/Slider";
import { Switch as AstryxSwitch } from "@astryxdesign/core/Switch";
import { TabList, Tab } from "@astryxdesign/core/TabList";
import { TextArea } from "@astryxdesign/core/TextArea";
import { TextInput } from "@astryxdesign/core/TextInput";
import { neutralTheme } from "@astryxdesign/theme-neutral/built";
import "@astryxdesign/core/reset.css";
import "@astryxdesign/core/astryx.css";
import "@astryxdesign/theme-neutral/theme.css";
export const libraryName = "Astryx";
export const Provider = ({ children }) => (
  <Theme theme={neutralTheme} mode="light">
    <div
      style={{
        "--art-accent": "var(--color-accent)",
        "--art-surface": "var(--color-background-muted)",
      }}
    >
      {children}
    </div>
  </Theme>
);
export const Card = ({ children }) => <AstryxCard padding={5}>{children}</AstryxCard>;
export const Button = ({ children, secondary, disabled, ...p }) => (
  <AstryxButton
    label={
      typeof children === "string" ? children : p["aria-label"] || "Action"
    }
    variant={secondary ? "secondary" : "primary"}
    isDisabled={disabled}
    {...p}
  >
    {children}
  </AstryxButton>
);
function useValue(value, initial, onChange) {
  const [local, setLocal] = useState(initial);
  return [
    value === undefined ? local : value,
    (v) => {
      setLocal(v);
      onChange?.(v);
    },
  ];
}
export function Input({
  multiline,
  value,
  defaultValue = "",
  onChange,
  required,
  ...p
}) {
  const [v, set] = useValue(value, defaultValue, onChange);
  const Component = multiline ? TextArea : TextInput;
  return <Component {...p} value={v} onChange={set} isRequired={required} />;
}
export function Check({ checked, defaultChecked = false, onChange, ...p }) {
  const [v, set] = useValue(checked, defaultChecked, onChange);
  return <CheckboxInput {...p} value={v} onChange={set} />;
}
export function Switch({ checked, defaultChecked = false, onChange, ...p }) {
  const [v, set] = useValue(checked, defaultChecked, onChange);
  return <AstryxSwitch {...p} value={v} onChange={set} />;
}
export const Badge = ({ children }) => <AstryxBadge label={children} />;
export const Avatar = AstryxAvatar;
export function Select({ value, defaultValue, options, onChange, ...p }) {
  const [v, set] = useValue(value, defaultValue || options[0], onChange);
  return (
    <Selector
      {...p}
      value={v}
      onChange={set}
      options={options.map((x) => ({ value: x, label: x }))}
    />
  );
}
export const Combo = (p) => <Select {...p} hasSearch />;
export function Tabs({ label, items }) {
  const [value, setValue] = useState(items[0].id);
  return (
    <>
      <TabList
        aria-label={label}
        role="tablist"
        value={value}
        onChange={setValue}
      >
        {items.map((x) => (
          <Tab key={x.id} value={x.id} label={x.label} />
        ))}
      </TabList>
      <div role="tabpanel">{items.find((x) => x.id === value).content}</div>
    </>
  );
}
export const Disclosure = ({ label, children }) => (
  <Collapsible trigger={label} defaultIsOpen={false}>
    {children}
  </Collapsible>
);
export const Progress = ProgressBar;
export const Slider = AstryxSlider;
export const Number = NumberInput;
export const Date = DateInput;
export const Color = ({ label, value, onChange }) => (
  <label className="field">
    {label}
    <input
      type="color"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  </label>
);
export const Rating = ({ value, onChange, label }) => (
  <Select
    label={label}
    options={["1", "2", "3", "4", "5"]}
    value={String(value)}
    onChange={(v) => onChange(Number(v))}
  />
);
export const Segments = ({ options, ...p }) => (
  <SegmentedControl {...p}>
    {options.map((x) => (
      <SegmentedControlItem key={x} value={x} label={x} />
    ))}
  </SegmentedControl>
);
export function Radio({ defaultValue, label, options }) {
  const [value, setValue] = useState(defaultValue);
  return (
    <RadioList label={label} value={value} onChange={setValue}>
      {options.map((x) => (
        <RadioListItem key={x} value={x} label={x} />
      ))}
    </RadioList>
  );
}
export const Dialog = ({ open, title, children, ...p }) => {
  const id = useId();
  if (!open) return null;
  return (
    <AstryxDialog isOpen={open} {...p} aria-labelledby={id}>
      <div className="stack">
        <h2 id={id}>{title}</h2>
        {children}
        <Button secondary onClick={() => p.onOpenChange(false)}>
          Close
        </Button>
      </div>
    </AstryxDialog>
  );
};
export const Drawer = ({ open, title, children, ...p }) => {
  if (!open) return null;
  return (
    <BottomSheet isOpen={open} label={title} {...p}>
      <div className="stack" style={{ padding: 24 }}>
        <h2>{title}</h2>
        {children}
        <Button secondary onClick={() => p.onOpenChange(false)}>
          Close
        </Button>
      </div>
    </BottomSheet>
  );
};
export const Menu = ({ label, items }) => (
  <DropdownMenu
    button={{ label }}
    items={items.map((x) => ({ label: x.label, onClick: x.action }))}
  />
);
export const Popover = ({ label, children }) => (
  <AstryxPopover
    label={label}
    content={
      <div className="stack" style={{ padding: 16, maxWidth: 320 }}>
        {children}
      </div>
    }
  >
    <AstryxButton label={label} />
  </AstryxPopover>
);
export const Breadcrumbs = ({ items }) => (
  <AstryxBreadcrumbs label="Current study path">
    {items.map(([label, href]) => (
      <BreadcrumbItem key={label} href={href || undefined} isCurrent={!href}>
        {label}
      </BreadcrumbItem>
    ))}
  </AstryxBreadcrumbs>
);

export const Link = AstryxLink;
