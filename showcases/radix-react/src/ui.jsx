import React, { useId } from "react";
import {
  Avatar as RadixAvatar,
  Badge as RadixBadge,
  Button as RadixButton,
  Card as RadixCard,
  Checkbox,
  Dialog as RadixDialog,
  DropdownMenu,
  Flex,
  Link as RadixLink,
  Popover as RadixPopover,
  Progress as RadixProgress,
  RadioGroup,
  SegmentedControl,
  Select as RadixSelect,
  Slider as RadixSlider,
  Switch as RadixSwitch,
  Tabs as RadixTabs,
  Text,
  TextArea,
  TextField,
  Theme,
} from "@radix-ui/themes";
import "@radix-ui/themes/styles.css";
export const libraryName = "Radix Themes";
export const Provider = ({ children }) => (
  <Theme appearance="light">
    <div
      style={{
        "--art-accent": "var(--accent-9)",
        "--art-surface": "var(--gray-3)",
      }}
    >
      {children}
    </div>
  </Theme>
);
export const Card = ({ children }) => <RadixCard size="3">{children}</RadixCard>;
export const Button = ({ secondary, ...p }) => (
  <RadixButton variant={secondary ? "soft" : "solid"} {...p} />
);
export function Input({ label, multiline, onChange, ...p }) {
  const id = useId();
  return (
    <label className="field" htmlFor={id}>
      <Text size="2">{label}</Text>
      {multiline ? (
        <TextArea
          id={id}
          {...p}
          onChange={(e) => onChange?.(e.target.value)}
        />
      ) : (
        <TextField.Root
          id={id}
          {...p}
          onChange={(e) => onChange?.(e.target.value)}
        />
      )}
    </label>
  );
}
export const Check = ({ label, onChange, ...p }) => (
  <Text as="label" size="2">
    <Flex gap="2" align="center">
      <Checkbox {...p} onCheckedChange={onChange} />
      {label}
    </Flex>
  </Text>
);
export const Switch = ({ label, onChange, ...p }) => (
  <Text as="label" size="2">
    <Flex gap="2" align="center">
      <RadixSwitch {...p} onCheckedChange={onChange} />
      {label}
    </Flex>
  </Text>
);
export const Badge = RadixBadge;
export const Avatar = ({ name }) => (
  <RadixAvatar
    fallback={name
      .split(" ")
      .map((x) => x[0])
      .join("")}
    aria-label={name}
  />
);
export function Select({ label, options, onChange, ...p }) {
  return (
    <div className="field">
      <Text size="2">{label}</Text>
      <RadixSelect.Root {...p} onValueChange={onChange}>
        <RadixSelect.Trigger aria-label={label} />
        <RadixSelect.Content>
          {options.map((x) => (
            <RadixSelect.Item key={x} value={x}>
              {x}
            </RadixSelect.Item>
          ))}
        </RadixSelect.Content>
      </RadixSelect.Root>
    </div>
  );
}
export const Tabs = ({ label, items }) => (
  <RadixTabs.Root defaultValue={items[0].id}>
    <RadixTabs.List aria-label={label}>
      {items.map((x) => (
        <RadixTabs.Trigger key={x.id} value={x.id}>
          {x.label}
        </RadixTabs.Trigger>
      ))}
    </RadixTabs.List>
    {items.map((x) => (
      <RadixTabs.Content key={x.id} value={x.id} style={{ paddingTop: 16 }}>
        {x.content}
      </RadixTabs.Content>
    ))}
  </RadixTabs.Root>
);
export const Progress = ({ value, max, label }) => (
  <RadixProgress value={(value / max) * 100} aria-label={label} />
);
export const Slider = ({ value, onChange, label }) => (
  <div className="field">
    <Text size="2">{label}</Text>
    <RadixSlider
      value={[value]}
      onValueChange={(v) => onChange(v[0])}
      ref={(node) =>
        node?.querySelector("[role=slider]")?.setAttribute("aria-label", label)
      }
    />
  </div>
);
export const Segments = ({ value, onChange, options, label }) => (
  <SegmentedControl.Root
    value={value}
    onValueChange={onChange}
    aria-label={label}
  >
    {options.map((x) => (
      <SegmentedControl.Item key={x} value={x}>
        {x}
      </SegmentedControl.Item>
    ))}
  </SegmentedControl.Root>
);
export const Radio = ({ label, options, ...p }) => (
  <RadioGroup.Root {...p} aria-label={label}>
    {options.map((x) => (
      <RadioGroup.Item key={x} value={x}>
        {x}
      </RadioGroup.Item>
    ))}
  </RadioGroup.Root>
);
export const Dialog = ({ open, onOpenChange, title, children }) => (
  <RadixDialog.Root open={open} onOpenChange={onOpenChange}>
    {open && (
      <RadixDialog.Content maxWidth="520px">
        <RadixDialog.Title>{title}</RadixDialog.Title>
        <div className="stack">
          {children}
          <RadixDialog.Close>
            <RadixButton variant="soft">Close</RadixButton>
          </RadixDialog.Close>
        </div>
      </RadixDialog.Content>
    )}
  </RadixDialog.Root>
);
export const Drawer = Dialog;
export const Menu = ({ label, items }) => (
  <DropdownMenu.Root>
    <DropdownMenu.Trigger>
      <RadixButton variant="soft">
        {label}
        <DropdownMenu.TriggerIcon />
      </RadixButton>
    </DropdownMenu.Trigger>
    <DropdownMenu.Content>
      {items.map((x) => (
        <DropdownMenu.Item key={x.label} onSelect={x.action}>
          {x.label}
        </DropdownMenu.Item>
      ))}
    </DropdownMenu.Content>
  </DropdownMenu.Root>
);
export const Popover = ({ label, children }) => (
  <RadixPopover.Root>
    <RadixPopover.Trigger>
      <RadixButton variant="soft">{label}</RadixButton>
    </RadixPopover.Trigger>
    <RadixPopover.Content maxWidth="320px">
      <div className="stack">{children}</div>
    </RadixPopover.Content>
  </RadixPopover.Root>
);
export const Disclosure = ({ label, children }) => (
  <details>
    <summary>{label}</summary>
    {children}
  </details>
);
export const Number = (p) => (
  <Input {...p} type="number" onChange={(v) => p.onChange(Number(v))} />
);
export const Date = (p) => <Input {...p} type="date" />;
export const Color = ({ label, ...p }) => (
  <label className="field">
    {label}
    <input
      type="color"
      value={p.value}
      onChange={(e) => p.onChange(e.target.value)}
    />
  </label>
);
export const Rating = ({ label, value, onChange }) => (
  <Select
    label={label}
    options={["1", "2", "3", "4", "5"]}
    value={String(value)}
    onChange={(v) => onChange(Number(v))}
  />
);
export function Combo({ label, options, ...p }) {
  const id = useId();
  return (
    <div>
      <Input label={label} {...p} list={id} />
      <datalist id={id}>
        {options.map((x) => (
          <option key={x} value={x} />
        ))}
      </datalist>
    </div>
  );
}
export const Breadcrumbs = ({ items }) => (
  <nav aria-label="Current study path">
    <Flex gap="2" wrap="wrap">
      {items.map(([label, href]) =>
        href ? (
          <RadixLink key={label} href={href}>
            {label} /
          </RadixLink>
        ) : (
          <Text key={label}>{label}</Text>
        ),
      )}
    </Flex>
  </nav>
);

export const Link = RadixLink;
