"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { Checkbox } from "@ui/base/checkbox"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldTitle,
} from "@ui/base/field"
import { FieldsetLegend, Fieldset } from "@ui/base/fieldset"
import { width } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  group: { maxWidth: width.xs },
})

const environments = [
  { id: "kubernetes", title: "Kubernetes", description: "Run GPU workloads on a K8s cluster." },
  { id: "vm", title: "Virtual Machine", description: "Access a cluster to run GPU workloads." },
]

export default function FieldChoiceCard() {
  const [selected, setSelected] = useState(["kubernetes"])

  return (
    <FieldGroup xstyle={styles.group}>
      <Fieldset>
        <FieldsetLegend variant="label">Compute Environment</FieldsetLegend>
        <FieldDescription>Select the compute environments for your cluster.</FieldDescription>
        <FieldGroup gap={3}>
          {environments.map((environment) => {
            const checked = selected.includes(environment.id)
            return (
              <FieldLabel
                key={environment.id}
                htmlFor={`compute-${environment.id}`}
                checked={checked}
              >
                <Field orientation="horizontal">
                  <FieldContent>
                    <FieldTitle>{environment.title}</FieldTitle>
                    <FieldDescription>{environment.description}</FieldDescription>
                  </FieldContent>
                  <Checkbox
                    id={`compute-${environment.id}`}
                    checked={checked}
                    onCheckedChange={(next) =>
                      setSelected(
                        next
                          ? [...selected, environment.id]
                          : selected.filter((id) => id !== environment.id),
                      )
                    }
                  />
                </Field>
              </FieldLabel>
            )
          })}
        </FieldGroup>
      </Fieldset>
    </FieldGroup>
  )
}
