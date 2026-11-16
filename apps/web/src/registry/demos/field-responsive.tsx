import * as stylex from "@stylexjs/stylex"
import { Button } from "@ui/base/button"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  fieldStyles,
} from "@ui/base/field"
import { FieldsetLegend, Fieldset } from "@ui/base/fieldset"
import { Input } from "@ui/base/input"
import { widths } from "@ui/theme/widths"

export default function FieldResponsive() {
  return (
    <form {...stylex.props(widths.lg)} onSubmit={(event) => event.preventDefault()}>
      <Fieldset>
        <FieldsetLegend>Profile</FieldsetLegend>
        <FieldDescription>This is how other researchers see you.</FieldDescription>
        <FieldGroup>
          <Field orientation="responsive">
            <FieldContent>
              <FieldLabel>Name</FieldLabel>
              <FieldDescription>Your name as it appears on your papers</FieldDescription>
            </FieldContent>
            <Input
              id="profile-name"
              placeholder="Ada Lovelace"
              required
              xstyle={fieldStyles.control}
            />
          </Field>
          <Field orientation="responsive">
            <Button type="submit">Submit</Button>
            <Button type="button" variant="outline">
              Cancel
            </Button>
          </Field>
        </FieldGroup>
      </Fieldset>
    </form>
  )
}
