# Accessibility

The library targets **WCAG 2.1 AA**. Accessibility is built into the primitives, not bolted on.

## Keyboard navigation

- All interactive elements are reachable and operable by keyboard.
- Overlays (`Modal`, `Drawer`, `Popover`, `Dropdown`, `Select`, `Combobox`, `DatePicker`) are
  built on **Radix UI**, which provides focus trapping, `Esc` to dismiss, arrow-key navigation,
  and focus restoration to the trigger on close.
- `CommandPalette` is fully keyboard-driven: `↑/↓` to move, `Enter` to select, `Esc` to close,
  and a global `⌘K / Ctrl-K` shortcut (via `useCommandPalette()`).
- `ContextMenu` closes on `Esc` and on outside click.

## Visible focus

A single, consistent focus ring is defined once in `globals.css` and applied via
`:focus-visible` to all interactive elements:

```css
:where(a, button, input, select, textarea, [role='button'], [tabindex]):focus-visible {
  outline: 2px solid var(--color-ring);
  outline-offset: 2px;
}
```

Components also add `focus-visible:ring-2 focus-visible:ring-ring` where a custom ring reads
better against the element's background.

## Semantic HTML & ARIA

- Landmarks: `AppShell` renders `header` + `main`; `SideNav`/`TopNav` use `nav` with
  `aria-label`; tables use real `table`/`thead`/`tbody`; timelines/feeds use `ol`/`ul`.
- **Icon-only buttons require a label.** `IconButton` has a required `label` prop that sets both
  `aria-label` and `title`:

  ```tsx
  <IconButton label="Close panel"><X /></IconButton>
  ```

- **Forms** are programmatically associated. Wrap controls in `<Field>` and it wires:
  - `label` ↔ control via a shared generated `id`
  - `aria-describedby` → the hint **or** error element
  - `aria-invalid` when an `error` is present
  - `aria-required` when `required`

  ```tsx
  <Field label="Work email" error="Enter a valid email" required>
    <Input type="email" />
  </Field>
  ```

- Sortable table headers expose sort state; selection checkboxes have `aria-label`s; the
  `Breadcrumbs` current page uses `aria-current="page"`; tabs/steppers set `aria-current`.

## Color & contrast

- Body and label text on surfaces target a contrast ratio ≥ **4.5:1**; large headings ≥ 3:1.
- **Status is never color-only.** Semantic colors are always paired with an icon and/or text
  (e.g. `Badge` with an icon, `StatusDot` with a `label`, approval rows with words).

## Motion & reduced motion

- Durations are short (150–320ms) with calm easing.
- When adding custom animation, respect the user's preference:

  ```css
  @media (prefers-reduced-motion: reduce) {
    * { animation: none !important; transition: none !important; }
  }
  ```

## Screen-reader affordances

- `Spinner` and progress states use `role="status"` with an accessible label.
- Decorative icons are marked `aria-hidden`.
- `Skeleton` placeholders are `aria-hidden` so they aren't announced.

## Testing checklist

- [ ] Tab through every interactive element; order is logical and focus is always visible.
- [ ] Operate overlays entirely by keyboard; focus returns to the trigger on close.
- [ ] Each form control announces its label, hint, and error.
- [ ] Run an automated audit (axe / Lighthouse) on each template.
- [ ] Verify contrast in both light and dark themes.
