# Enterprise Search Components

Recruiting-grade search & filtering. Import from `@/components/search`.

---

## CandidateSearchBar

Primary search input with a filter trigger (and active-filter count) and an optional saved-search
slot.

```tsx
import { CandidateSearchBar, SavedSearchDropdown } from '@/components/search';

<CandidateSearchBar
  value={query}
  onChange={setQuery}
  onOpenFilters={() => setDrawer(true)}
  activeFilterCount={3}
  savedSearch={<SavedSearchDropdown searches={savedSearches} onSelect={apply} onSaveCurrent={save} />}
/>
```

---

## FilterDrawer & FilterGroup

A right-side drawer for structured filtering, with apply / clear actions. Compose filter controls
inside, grouped with `FilterGroup`.

```tsx
import { FilterDrawer, FilterGroup, SenioritySelector, SkillsTaxonomyPicker,
         LocationRadiusSelector } from '@/components/search';

<FilterDrawer open={open} onOpenChange={setOpen} onApply={apply} onClear={clear}>
  <FilterGroup label="Seniority">
    <SenioritySelector value={seniority} onChange={setSeniority} />
  </FilterGroup>
  <FilterGroup label="Competencies">
    <SkillsTaxonomyPicker options={skillOptions} value={skills} onChange={setSkills} />
  </FilterGroup>
  <FilterGroup label="Location">
    <LocationRadiusSelector location={loc} onLocationChange={setLoc} radius={r} onRadiusChange={setR} />
  </FilterGroup>
</FilterDrawer>
```

---

## SavedSearchDropdown

```tsx
import { SavedSearchDropdown } from '@/components/search';

<SavedSearchDropdown
  searches={[{ id: 's1', name: 'Industrial COOs · NA', count: 64 }]}
  onSelect={(id) => loadSearch(id)}
  onSaveCurrent={() => saveCurrent()}
/>
```

---

## SenioritySelector

Pill multi-select over the fixed seniority taxonomy (`Board → Director`).

```tsx
<SenioritySelector value={['C-Suite', 'EVP']} onChange={setSeniority} />
```

---

## SkillsTaxonomyPicker

Tagged multi-select for competencies/skills (wraps `MultiSelect`).

```tsx
<SkillsTaxonomyPicker options={skillOptions} value={skills} onChange={setSkills} />
```

---

## TalentPoolSelector

Single-select over saved talent pools (wraps `Select`).

```tsx
<TalentPoolSelector pools={talentPools} value={pool} onChange={setPool} />
```

---

## LocationRadiusSelector

Location text input + radius slider.

```tsx
<LocationRadiusSelector
  location={location} onLocationChange={setLocation}
  radius={radius} onRadiusChange={setRadius}
/>
```

---

## BooleanSearchBuilder

Visual boolean query builder (AND / OR / NOT clauses over fields).

```tsx
import { BooleanSearchBuilder, type BooleanClause } from '@/components/search';

const [clauses, setClauses] = useState<BooleanClause[]>([
  { id: '1', operator: 'AND', field: 'title', value: 'Operations' },
]);

<BooleanSearchBuilder clauses={clauses} onChange={setClauses} />
```

Each `BooleanClause`: `{ id, operator: 'AND' | 'OR' | 'NOT', field, value }`. The first row reads
`WHERE`; subsequent rows expose the operator select. Add/remove rows inline.
