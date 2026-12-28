**Key insight:** one piece of state, the selected tab, drives everything else: `aria-selected`, `tabIndex`, and which panel is visible. The rest of the work is the WAI-ARIA tabs pattern, which interviewers use to see whether you know keyboard accessibility beyond "add an onClick".

## Approach

1. **Markup.** A `role="tablist"` containing `role="tab"` buttons, and one `role="tabpanel"` per tab. Give each tab an `id` and each panel `aria-labelledby` that id, so a screen reader announces "Specs, tab panel".
2. **Roving tabindex.** Only the selected tab has `tabIndex={0}`; the others get `-1`. Tab moves into the strip and straight out to the panel, instead of stopping on every tab.
3. **Keys.** On `keydown` of a tab, map `ArrowRight`/`ArrowLeft`/`Home`/`End` to a target index (wrapping with modular arithmetic), select it **and** move focus to it. `preventDefault()` stops Home/End from scrolling the page.
4. **Hide panels with `hidden`.** Rendering all panels with `hidden` keeps their DOM (and any state inside them) alive; rendering only the selected one is simpler and also fine. Both remove the hidden ones from the accessibility tree; `display: none` via a class works too, but `opacity: 0` or `height: 0` does not.

## React vs vanilla

- React: a `ref` array to focus the new tab after `setSelected`. Because focus happens in the same event, it's safe to focus the existing button; the element doesn't change, only its attributes.
- Vanilla: one listener on the tablist for clicks and keys (delegation), and a `render()` that sets attributes from `selected`.

## Pitfalls

- Using `<a href="#">` or `<div onClick>` for tabs: no keyboard support and the wrong semantics.
- Moving focus without changing selection (manual activation) when the spec asks for automatic activation, or the reverse.
- Forgetting the wrap-around: `index + 1` past the end selects nothing.
- Making every tab tabbable, which forces keyboard users through all of them.

## Follow-ups

- Manual activation: arrows move focus only, Enter/Space selects. When would you prefer it? (Panels that are expensive to render.)
- Make it a reusable `<Tabs>` with compound components (`<Tabs.List>`, `<Tabs.Tab>`, `<Tabs.Panel>`) sharing state through context.
- Sync the selected tab to the URL (`?tab=specs`) so it survives reloads and can be linked.
- Vertical tabs: ArrowUp/ArrowDown and `aria-orientation="vertical"`.
