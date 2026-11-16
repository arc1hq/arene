import * as stylex from "@stylexjs/stylex"
import { Button } from "@ui/base/button"
import { Checkbox } from "@ui/base/checkbox"
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldSeparator } from "@ui/base/field"
import { FieldsetLegend, Fieldset } from "@ui/base/fieldset"
import { Input } from "@ui/base/input"
import { space } from "@ui/theme/tokens.stylex"
import { widths } from "@ui/theme/widths"

const styles = stylex.create({
  columns: { display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: space.s4 },
})

export default function FieldDemo() {
  return (
    <form {...stylex.props(widths.md)} onSubmit={(event) => event.preventDefault()}>
      <FieldGroup>
        <Fieldset>
          <FieldsetLegend>Card Details</FieldsetLegend>
          <FieldDescription>We charge this card on the first of each month</FieldDescription>
          <FieldGroup>
            <Field>
              <FieldLabel>Cardholder Name</FieldLabel>
              <Input id="checkout-card-name" placeholder="Ada Lovelace" required />
            </Field>
            <Field>
              <FieldLabel>Card Number</FieldLabel>
              <Input id="checkout-card-number" placeholder="0000 0000 0000 0000" required />
              <FieldDescription>The 16 digits on the front of the card</FieldDescription>
            </Field>
            <div {...stylex.props(styles.columns)}>
              <Field>
                <FieldLabel>Month</FieldLabel>
                <Input id="checkout-exp-month" placeholder="MM" required />
              </Field>
              <Field>
                <FieldLabel>Year</FieldLabel>
                <Input id="checkout-exp-year" placeholder="YYYY" required />
              </Field>
              <Field>
                <FieldLabel>CVV</FieldLabel>
                <Input id="checkout-cvv" placeholder="123" required />
              </Field>
            </div>
          </FieldGroup>
        </Fieldset>
        <FieldSeparator />
        <Fieldset>
          <FieldsetLegend>Invoice Address</FieldsetLegend>
          <FieldDescription>Where we send the monthly invoice for your lab</FieldDescription>
          <FieldGroup>
            <Field orientation="horizontal">
              <Checkbox id="checkout-use-lab-address" defaultChecked />
              <FieldLabel>Use the lab&apos;s address</FieldLabel>
            </Field>
          </FieldGroup>
        </Fieldset>
        <Field orientation="horizontal">
          <Button type="submit">Submit</Button>
          <Button variant="outline" type="button">
            Cancel
          </Button>
        </Field>
      </FieldGroup>
    </form>
  )
}
