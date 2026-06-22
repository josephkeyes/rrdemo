# Forms

Accessible, controlled form components. Import from `@/components/forms`.

---

## Field (the wrapper)

`Field` is the accessibility backbone. Wrap any control and it wires the label, hint, and error
to the control via `aria-describedby` / `aria-invalid` (using React context + a generated id).

```tsx
import { Field, Input } from '@/components/forms';

<Field label="Work email" hint="Used for offer correspondence" required>
  <Input type="email" placeholder="name@firm.com" />
</Field>

<Field label="Email" error="Please enter a valid email address.">
  <Input defaultValue="not-an-email" />
</Field>
```

| Prop | Type |
| --- | --- |
| `label` | `ReactNode` |
| `hint` | `ReactNode` (hidden when an error is shown) |
| `error` | `string` (renders invalid state + message) |
| `required` | `boolean` (adds `*` and `aria-required`) |
| `labelAddon` | `ReactNode` (right side of the label row, e.g. char count) |

> `Input`, `Textarea`, `Select`, `Combobox`, `MultiSelect`, `DatePicker` all read `Field` context
> automatically — when wrapped, they pick up the id, invalid state, and describedby wiring.

---

## Input

```tsx
import { Input } from '@/components/forms';
import { Search } from 'lucide-react';

<Input placeholder="Full name" />
<Input leadingIcon={<Search />} placeholder="Search…" />
<Input addon="USD" inputSize="lg" />
<Input invalid />
```

Props: `leadingIcon`, `trailingIcon`, `addon`, `invalid`, `inputSize` (`sm | md | lg`), plus all
native input attributes.

## Textarea

```tsx
<Textarea rows={4} placeholder="Interview notes…" />
```

---

## SearchInput

Controlled search box with a clear button and optional loading spinner.

```tsx
import { SearchInput } from '@/components/forms';

const [q, setQ] = useState('');
<SearchInput value={q} onChange={setQ} loading={isFetching} placeholder="Search candidates…" />
```

---

## Select

Radix-based native-feeling select.

```tsx
import { Select } from '@/components/forms';

<Select
  options={[
    { value: 'fs', label: 'Financial Services' },
    { value: 'tech', label: 'Technology', disabled: true },
  ]}
  value={value}
  onValueChange={setValue}
  placeholder="Select practice…"
  size="md"
/>
```

---

## Combobox (single, type-ahead)

```tsx
import { Combobox } from '@/components/forms';

<Combobox
  options={[{ value: 'voss', label: 'Katherine Voss', description: 'COO · Meridian' }]}
  value={value}
  onChange={setValue}
  searchPlaceholder="Search…"
/>
```

## MultiSelect (multiple, tagged)

```tsx
import { MultiSelect } from '@/components/forms';

<MultiSelect options={skillOptions} value={skills} onChange={setSkills} maxVisibleTags={4} />
```

Both filter as you type and read `Field` invalid state.

---

## DatePicker & DateRangePicker

Built on `react-day-picker` + `date-fns`, rendered in a popover.

```tsx
import { DatePicker, DateRangePicker } from '@/components/forms';

<DatePicker value={date} onChange={setDate} />
<DateRangePicker value={range} onChange={setRange} /> {/* range: { from, to } */}
```

---

## Number inputs

```tsx
import { CurrencyInput, PercentageInput, PhoneInput } from '@/components/forms';

<CurrencyInput value={comp} onChange={setComp} currencySymbol="$" />  {/* formats with commas on blur */}
<PercentageInput value={pct} onChange={setPct} />                     {/* clamps 0–100, % addon */}
<PhoneInput value={phone} onChange={setPhone} />                      {/* (555) 000-0000 */}
```

`CurrencyInput`/`PercentageInput` use `number | null`; `PhoneInput` stores raw digits.

---

## Slider

```tsx
import { Slider } from '@/components/forms';

<Slider defaultValue={[40, 80]} min={0} max={100} step={5} showValue
        formatValue={(v) => `$${v}0K`} />
```

Single or range (one or two values). Built on Radix Slider.

---

## Choice controls — Checkbox, RadioGroup, Switch

```tsx
import { Checkbox, RadioGroup, Switch } from '@/components/forms';

<Checkbox label="Include passive candidates" hint="Not actively looking" defaultChecked />
<Checkbox indeterminate />   {/* tri-state, e.g. table "select all" */}

<RadioGroup
  defaultValue="retained"
  options={[
    { value: 'retained', label: 'Retained search' },
    { value: 'project', label: 'Project-based', hint: 'Fixed fee' },
  ]}
/>

<Switch label="Notify stakeholders on stage change" defaultChecked />
```

---

## Toggle & SegmentedControl

```tsx
import { Toggle, SegmentedControl } from '@/components/forms';

<Toggle pressed={bold} onPressedChange={setBold}>Bold</Toggle>

<SegmentedControl
  aria-label="View"
  value={view}                       // controlled
  onChange={setView}
  options={[
    { value: 'grid', label: 'Grid' },
    { value: 'list', label: 'List' },
    { value: 'board', label: 'Board' },
  ]}
/>
```

---

## FileUpload

Drag-and-drop / browse uploader with per-file progress.

```tsx
import { FileUpload, type UploadedFile } from '@/components/forms';

<FileUpload
  files={files}                 // UploadedFile[] (id, name, size, status, progress?)
  onAdd={(fileList) => enqueue(fileList)}
  onRemove={(id) => remove(id)}
  accept=".pdf,.doc,.docx"
  hint="PDF or Word, up to 10MB"
/>
```

---

## Integrating with React Hook Form + Zod

Components are controlled, so they slot into RHF via `Controller`. Validation, error display, and
async submission are all driven by RHF + a Zod schema:

```tsx
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Field, Input, Select } from '@/components/forms';
import { Button } from '@/components/foundations';

const schema = z.object({
  name: z.string().min(2, 'Name is required'),
  practice: z.string().min(1, 'Select a practice'),
});
type Values = z.infer<typeof schema>;

function NewMandateForm() {
  const { control, register, handleSubmit, formState: { errors, isSubmitting } } =
    useForm<Values>({ resolver: zodResolver(schema) });

  return (
    <form onSubmit={handleSubmit(async (values) => { await api.create(values); })}>
      <Field label="Role title" error={errors.name?.message} required>
        <Input {...register('name')} />
      </Field>

      <Field label="Practice" error={errors.practice?.message} required>
        <Controller
          control={control}
          name="practice"
          render={({ field }) => (
            <Select options={practices} value={field.value} onValueChange={field.onChange} />
          )}
        />
      </Field>

      <Button type="submit" loading={isSubmitting}>Create mandate</Button>
    </form>
  );
}
```

> `react-hook-form`, `zod`, and `@hookform/resolvers` are available in the demo app. When
> consuming the published package, install them in your own project (they are not bundled).
