import React from "react";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import {
  Accordion,
  AccordionItem,
  AccordionItemHeader,
  AccordionItemPanel,
  AccordionItemTitle,
  ActionButton,
  Avatar as SpectrumAvatar,
  Badge as SpectrumBadge,
  Button as SpectrumButton,
  Checkbox,
  ColorField,
  ComboBox,
  ComboBoxItem,
  Content,
  DatePicker,
  Dialog as SpectrumDialog,
  DialogContainer,
  DialogTrigger,
  Heading,
  Link as SpectrumLink,
  Menu as SpectrumMenu,
  MenuItem,
  MenuTrigger,
  NumberField,
  Picker,
  PickerItem,
  Popover as SpectrumPopover,
  ProgressBar,
  Provider as SpectrumProvider,
  Radio as SpectrumRadio,
  RadioGroup,
  SegmentedControl,
  SegmentedControlItem,
  Slider as SpectrumSlider,
  Switch as SpectrumSwitch,
  Tab,
  TabList,
  TabPanel,
  Tabs as SpectrumTabs,
  TextArea,
  TextField,
} from "@react-spectrum/s2";
import { parseDate } from "@internationalized/date";
import "@react-spectrum/s2/page.css";
export const libraryName = "React Spectrum 2";
export const Provider = ({ children }) => (
  <SpectrumProvider
    colorScheme="light"
    background="base"
    styles={style({ font: "body", color: "body" })}
  >
    {children}
  </SpectrumProvider>
);
// S2 Card is a collection item, not a generic interactive form surface.
export const Card = ({ children }) => (
  <div
    className={style({
      padding: 20,
      borderWidth: 1,
      borderStyle: "solid",
      borderColor: "gray-300",
      borderRadius: "lg",
      backgroundColor: "layer-1",
    })}
  >
    {children}
  </div>
);
export const Button = ({ secondary, onClick, disabled, ...p }) => (
  <SpectrumButton
    variant={secondary ? "secondary" : "accent"}
    onPress={onClick}
    isDisabled={disabled}
    {...p}
  />
);
export const Input = ({ multiline, required, ...p }) =>
  multiline ? (
    <TextArea {...p} isRequired={required} />
  ) : (
    <TextField {...p} isRequired={required} />
  );
export const Check = ({ label, checked, defaultChecked, ...p }) => (
  <Checkbox isSelected={checked} defaultSelected={defaultChecked} {...p}>
    {label}
  </Checkbox>
);
export const Switch = ({ label, checked, defaultChecked, ...p }) => (
  <SpectrumSwitch isSelected={checked} defaultSelected={defaultChecked} {...p}>
    {label}
  </SpectrumSwitch>
);
export const Badge = ({ children }) => (
  <SpectrumBadge variant="neutral">{children}</SpectrumBadge>
);
export const Avatar = ({ name }) => (
  <SpectrumAvatar
    alt={name}
    src={
      "data:image/svg+xml," +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#ddd"/><text x="20" y="26" text-anchor="middle" font-family="sans-serif" font-size="14">${name
          .split(" ")
          .map((x) => x[0])
          .join("")}</text></svg>`,
      )
    }
  />
);
export const Select = ({ options, value, defaultValue, onChange, ...p }) => (
  <Picker
    {...p}
    selectedKey={value}
    defaultSelectedKey={defaultValue}
    onSelectionChange={onChange}
  >
    {options.map((x) => (
      <PickerItem key={x} id={x}>
        {x}
      </PickerItem>
    ))}
  </Picker>
);
export const Combo = ({ options, value, onChange, ...p }) => (
  <ComboBox
    {...p}
    selectedKey={value || null}
    onSelectionChange={(v) => onChange(v || "")}
  >
    {options.map((x) => (
      <ComboBoxItem key={x} id={x}>
        {x}
      </ComboBoxItem>
    ))}
  </ComboBox>
);
export const Tabs = ({ label, items }) => (
  <SpectrumTabs aria-label={label}>
    <TabList>
      {items.map((x) => (
        <Tab key={x.id} id={x.id}>
          {x.label}
        </Tab>
      ))}
    </TabList>
    {items.map((x) => (
      <TabPanel key={x.id} id={x.id}>
        {x.content}
      </TabPanel>
    ))}
  </SpectrumTabs>
);
export const Disclosure = ({ label, children }) => (
  <Accordion>
    <AccordionItem id="review">
      <AccordionItemHeader>
        <AccordionItemTitle>{label}</AccordionItemTitle>
      </AccordionItemHeader>
      <AccordionItemPanel>{children}</AccordionItemPanel>
    </AccordionItem>
  </Accordion>
);
export const Progress = ({ max, ...p }) => (
  <ProgressBar {...p} maxValue={max} />
);
export const Slider = SpectrumSlider;
export const Number = ({ min, max, ...p }) => (
  <NumberField {...p} minValue={min} maxValue={max} />
);
export const Date = ({ value, onChange, ...p }) => (
  <DatePicker
    {...p}
    value={value ? parseDate(value) : null}
    onChange={(v) => onChange(v?.toString() || "")}
  />
);
export const Color = ({ onChange, ...p }) => (
  <ColorField
    {...p}
    onChange={(v) => {
      if (v) onChange(v.toString("hex"));
    }}
  />
);
export const Rating = ({ value, onChange, ...p }) => (
  <Select
    {...p}
    options={["1", "2", "3", "4", "5"]}
    value={String(value)}
    onChange={(v) => onChange(Number(v))}
  />
);
export const Segments = ({ label, options, value, onChange }) => (
  <SegmentedControl
    aria-label={label}
    selectedKey={value}
    onSelectionChange={onChange}
  >
    {options.map((x) => (
      <SegmentedControlItem key={x} id={x}>
        {x}
      </SegmentedControlItem>
    ))}
  </SegmentedControl>
);
export const Radio = ({ options, ...p }) => (
  <RadioGroup {...p}>
    {options.map((x) => (
      <SpectrumRadio key={x} value={x}>
        {x}
      </SpectrumRadio>
    ))}
  </RadioGroup>
);
export const Dialog = ({ open, onOpenChange, title, children }) => (
  <DialogContainer onDismiss={() => onOpenChange(false)}>
    {open && (
      <SpectrumDialog>
        <Heading slot="title">{title}</Heading>
        <Content>
          <div className="stack">
            {children}
            <Button secondary onClick={() => onOpenChange(false)}>
              Close
            </Button>
          </div>
        </Content>
      </SpectrumDialog>
    )}
  </DialogContainer>
);
export const Drawer = Dialog;
export const Menu = ({ label, items }) => (
  <MenuTrigger>
    <ActionButton>{label}</ActionButton>
    <SpectrumMenu onAction={(key) => items.find((x) => x.label === key)?.action()}>
      {items.map((x) => (
        <MenuItem key={x.label} id={x.label}>
          {x.label}
        </MenuItem>
      ))}
    </SpectrumMenu>
  </MenuTrigger>
);
export const Popover = ({ label, children }) => (
  <DialogTrigger>
    <ActionButton>{label}</ActionButton>
    <SpectrumPopover aria-label={label}>
      <div className="stack">{children}</div>
    </SpectrumPopover>
  </DialogTrigger>
);
// Use semantic breadcrumbs with native S2 links: S2 1.7.1's automatic
// collapse currently omits the final item in this narrow-card fixture.
export const Breadcrumbs = ({ items }) => (
  <nav aria-label="Current study path">
    <div className="row">
      {items.map(([label, href], i) => (
        <React.Fragment key={label}>
          {i > 0 && <span aria-hidden="true">/</span>}
          {href ? (
            <SpectrumLink href={href}>{label}</SpectrumLink>
          ) : (
            <span aria-current="page">{label}</span>
          )}
        </React.Fragment>
      ))}
    </div>
  </nav>
);

export const Link = SpectrumLink;
