# Dropdown Menu

- The popup, submenu, item, label, separator and shortcut styles live in `lib/menu-styles.ts`, which Context Menu, Menubar, Combobox and Select read too, so the four menus can't drift apart again (they had: 8rem against 9rem floors, 6rem against 8rem submenus).
- A submenu's default `alignOffset` is `submenuAlignOffset`, a function rather than a number. The offset is minus the popup's padding so the first sub-item lines up with the row that opened it, but Base UI takes pixels and the padding is `space.s1` in rem, so the function converts it with the root font size. The old `-3` was that sum less 1px, and left the first item 1px low.
- `DropdownMenuLinkItem` takes its own `disabled`, because Base UI's link item has no disabled state. `pointer-events: none` stops the mouse, and the `onClick` guard stops Enter on a highlighted link.
