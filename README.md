# Todo Aplikacia PROJEKT 4IT427 mita05

Semestralny projekt z kurzu **4IT427 Zaklady Reactu** na VSE v Prahe

## Popis projektu

Vytvorila som jednoduchu webovu aplikaciu na spravu uloh, tzv Todo list.
Mozete v nej pridavat nove todocka mazat ich, oznacovat ako splnene alebo nesplnene a filtrovat podla stavu.

Projekt som robila ako semestralnu pracu z kurzu Zaklady Reactu. Chcela som v nom ukazat vsetky zakladne koncepty Reactu ktore sme sa na kurze naucili.
Ako technologie som zvolila React s TypeScriptom pretoze TypeScript pomaha odhalit chyby este pred spustenim.
Na stylovanie som pouzila CSS Modules ktore zarucuju, ze styly jednej komponenty neovplyvnia ine komponenty.
Data pri starte aplikacie nacitavam z verejneho testovacieho API JSONPlaceholder.

---

## Pouzite technologie

| Technologia | Verzia | Na co sa pouziva |
|---|---|---|
| React | 19 | zakladny UI framework |
| TypeScript | 6 | typova bezpecnost kodu |
| Vite | 8 | vyvojovy server a bundler |
| React Router | v7 | prepinanie stranok bez refreshu |
| CSS Modules | - | izolovane stylovanie komponent |
| Vitest | 4 | unit a integracne testy |
| React Testing Library | 16 | testovanie React komponent |
| JSONPlaceholder | - | simulacia REST API pre ukazku dat |

---

## Struktura priecinkov

```
src/
├── api/            # komunikacia s API JSONPlaceholder
├── components/     # znovupouzitelne UI komponenty
│   ├── TodoItem.tsx       # jedna polozka todo
│   ├── AddTodoForm.tsx    # formular pre pridanie todu
│   ├── TodoFilter.tsx     # tlacidla na filtrovanie
│   └── TodoStats.tsx      # statistiky celkom splnene zostava
├── context/        # TodoContext zdielany stav aplikacie
├── hooks/          # vlastny hook useTodos
├── pages/          # stranky aplikacie
│   ├── HomePage.tsx       # domovska stranka /
│   ├── TodosPage.tsx      # stranka s todockami /todos
│   └── AboutPage.tsx      # o projekte /about
├── types/          # TypeScript typy Todo a FilterType
└── utils/          # pomocne funkcie a ich unit testy
```
---
## Instalacia

```bash
cd PROJEKT_4IT427_mita05
npm install
```
---

## Spustenie projektu
```bash
npm run dev
```
Aplikacia bude dostupna na adrese **http://localhost:5173**
---

## Pouzitie aplikacie

Po spusteni sa automaticky nacitatuju todocka zo servera JSONPlaceholder

Na stranke **Ulohy** mozete
- pisat do policka a kliknut Pridat todo pre pridanie noveho todu
- nazov musi mat aspon 3 znaky inak sa zobrazi chybova hlaska
- kliknut na tlacidlo pre zmenu stavu splnene alebo nesplnene
- kliknut na Zmazat pre odstranenie todo
- pouzit filtrovacie tlacidla> Vsetky,Aktivne, Splnene na filtrovanie zoznamu
- vidiet statistiky v hornej casti kolko todocok je celkom splnenych a kolko zostava

---

## Testovanie

```bash
npm test
```
Projekt obsahuje dva druhy testov

### Unit testy

**Subor** `src/utils/todoUtils.test.ts`

Testuju pomocne funkcie ktore nesuvisia s Reactom

Testovane funkcie
- `filterTodos` filtruje zoznam podla zvoleného filtra
- `calculateCompletedCount` spocita splnene todocka

Pokryte scenare
- happy path standardne vstupy s ocakavanym vysledkom
- edge case prazdne pole vsetky splnene

### Integracny test

**Subor** `src/components/TodoItem.test.tsx`

Testuje komponentu TodoItem ako celok v simulovanom prehliadaci

Overuje
- zobrazenie nazvu todocka
- zobrazenie alebo skrytie odznaku Splnene podla stavu completed
- zavolanie onToggle so spravnym id pri kliknuti na tlacidlo
- zavolanie onRemove so spravnym id pri kliknuti na Zmazat

```typescript
it('zavola onToggle pri kliknuti na zmenu stavu', async () => {
  const handleToggle = vi.fn()
  render(<TodoItem id={1} title="Kupit mlieko" completed={false}
                   onToggle={handleToggle} onRemove={() => {}} />)
  await userEvent.click(screen.getByRole('button', { name: /označit ako splnene/i }))
  expect(handleToggle).toHaveBeenCalledWith(1)
})
```

---

## Rutovanie

Aplikacia pouziva **React Router v7**

| URL | Stranka | Popis |
|---|---|---|
| `/` | HomePage | uvitacia stranka s odkazom na todocka |
| `/todos` | TodosPage | hlavna stranka s celou funkcionalitou |
| `/about` | AboutPage | popis projektu a technologii |
| `*` | redirect | neznama URL sa presmeruje na domov |

Navigacia je cez komponentu `NavLink` ktora automaticky prida aktivny styl aktualnemu odkazu

```tsx
<NavLink
  to="/todos"
  className={({ isActive }) => (isActive ? styles.active : styles.link)}
>
  Ulohy
</NavLink>
```

---

## Context API

`TodoContext` v subore `src/context/TodoContext.tsx` riesi problem **prop drilling**
To je situacia ked musime predat data cez vela vrstiev komponent len preto aby ich dostala komponenta hlbsie v strome.
S kontextom ma lubovolna komponenta pristup k datam priamo bez medzivrstiev.

Kontext poskytuje

```typescript
type TodoContextValue = {
  todos: Todo[]
  loading: boolean
  error: string | null
  addTodo: (title: string) => void
  removeTodo: (id: number) => void
  toggleTodo: (id: number) => void
}
```

Ku kontextu pristupujem cez vlastny hook `useTodos` nie priamo cez `useContext`

---

## Vlastny hook useTodos

Hook `useTodos` v subore `src/hooks/useTodos.ts` zapuzdruje logiku pre pracu s todockami

Vrati

```typescript
const {
  todos,      // filtrovany zoznam todocok
  loading,    // stav nacitavania
  error,      // chybova hlaska
  filter,     // aktualny filter all active completed
  setFilter,  // zmena filtra
  stats,      // { total, completed, remaining }
  addTodo,
  removeTodo,
  toggleTodo,
} = useTodos()
```

Komponenty nepotrebuju robit ziadne vypocty ani pristupovat priamo ku kontextu
Staci zavolat `useTodos()` a dostanu vsetko co potrebuju

---

## Autor

Adela Mitrova
LS 2025/2026
Kurz 4IT427 Zaklady Reactu
