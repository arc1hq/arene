# Menubar

- The bar is `states.well` with the tabs list's 3px inset, and a trigger's corner nests in it: `radius.lg` less the inset. Triggers carry a 1px border, transparent until focus or the open key colours it, so opening a menu doesn't shift the row.
- An idle trigger's hover is `itemHighlightBg`, not `muted`: the well is `muted`, so the old hover vanished into it.
- The open trigger is the raised key, `states.key` + `keySurface` merged after `states.focusRing` so a keyboard-opened menu keeps both the key's shadow and the halo. `states.wellKey` is merged after them: the face, edge and lift every key in a well shares with the tabs pill.
