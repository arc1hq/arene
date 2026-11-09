import * as stylex from "@stylexjs/stylex"
import { Field, FieldDescription, FieldLabel } from "@ui/base/field"
import { FieldsetLegend, Fieldset } from "@ui/base/fieldset"
import { RadioGroup, RadioGroupItem } from "@ui/base/radio-group"

const styles = stylex.create({
  fieldset: { maxWidth: "20rem" },
  label: { fontWeight: 400 },
})

const plans = [
  { id: "monthly", label: "Monthly ($9.99/month)" },
  { id: "yearly", label: "Yearly ($99.99/year)" },
  { id: "lifetime", label: "Lifetime ($299.99)" },
]

export default function RadioGroupFieldset() {
  return (
    <Fieldset xstyle={styles.fieldset}>
      <FieldsetLegend variant="label">Subscription plan</FieldsetLegend>
      <FieldDescription>Yearly and lifetime plans offer significant savings.</FieldDescription>
      <RadioGroup defaultValue="monthly" name="subscription-plan">
        {plans.map((plan) => (
          <Field key={plan.id} orientation="horizontal">
            <RadioGroupItem value={plan.id} id={`billing-${plan.id}`} />
            <FieldLabel xstyle={styles.label}>{plan.label}</FieldLabel>
          </Field>
        ))}
      </RadioGroup>
    </Fieldset>
  )
}
