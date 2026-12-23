import { choice, definePlayground, expr, jsx, snippet, ui } from "../../lib/playground"

export default definePlayground({
  controls: {
    size: choice(["default", "sm"], { fallback: "default" }),
    variant: choice(["default", "outline", "secondary", "ghost", "destructive", "link"], {
      fallback: "default",
    }),
  },
  code: ({ size, variant }) =>
    snippet(
      [
        ui(
          "alert-dialog",
          "AlertDialog",
          "AlertDialogAction",
          "AlertDialogCancel",
          "AlertDialogContent",
          "AlertDialogDescription",
          "AlertDialogFooter",
          "AlertDialogHeader",
          "AlertDialogTitle",
          "AlertDialogTrigger",
        ),
        ui("button", "Button"),
      ],
      jsx(
        "AlertDialog",
        {},
        jsx(
          "AlertDialogTrigger",
          { render: expr('<Button variant="outline" />') },
          "Delete project",
        ),
        jsx(
          "AlertDialogContent",
          { size },
          jsx(
            "AlertDialogHeader",
            {},
            jsx("AlertDialogTitle", {}, "Delete this project?"),
            jsx(
              "AlertDialogDescription",
              {},
              "Its pages, drafts and settings are removed for everyone. You can&apos;t undo this.",
            ),
          ),
          jsx(
            "AlertDialogFooter",
            {},
            jsx("AlertDialogCancel", {}, "Cancel"),
            jsx("AlertDialogAction", { variant }, "Continue"),
          ),
        ),
      ),
    ),
})
