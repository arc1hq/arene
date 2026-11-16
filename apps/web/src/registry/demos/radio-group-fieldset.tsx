import * as stylex from "@stylexjs/stylex"
import { Field, FieldDescription, FieldLabel } from "@ui/base/field"
import { FieldsetLegend, Fieldset } from "@ui/base/fieldset"
import { RadioGroup, RadioGroupItem } from "@ui/base/radio-group"
import { textStyles } from "@ui/base/text"
import { width } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  fieldset: { maxWidth: width.xs },
})

const plans = [
  { id: "monthly", label: "Monthly ($12/month)" },
  { id: "yearly", label: "Yearly ($120/year)" },
  { id: "lifetime", label: "Lifetime ($360)" },
]

export default function RadioGroupFieldset() {
  return (
    <Fieldset xstyle={styles.fieldset}>
      <FieldsetLegend variant="label">Billing period</FieldsetLegend>
      <FieldDescription>Paying yearly costs two months less than monthly.</FieldDescription>
      <RadioGroup defaultValue="monthly" name="subscription-plan">
        {plans.map((plan) => (
          <Field key={plan.id} orientation="horizontal">
            <RadioGroupItem value={plan.id} id={`billing-${plan.id}`} />
            <FieldLabel xstyle={textStyles.weights.normal}>{plan.label}</FieldLabel>
          </Field>
        ))}
      </RadioGroup>
    </Fieldset>
  )
}
