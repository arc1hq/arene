import { useId, useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { Checkbox } from "@ui/base/checkbox"
import { CheckboxGroup } from "@ui/base/checkbox-group"
import { Field, FieldItem, FieldLabel } from "@ui/base/field"
import { VStack } from "@ui/base/stack"
import { space } from "@ui/theme/tokens.stylex"
const management = ["create-user", "edit-user", "delete-user", "assign-roles"]
const permissions = ["view-dashboard", "access-reports", ...management]
const labels: Record<string, string> = {
  "view-dashboard": "View Dashboard",
  "access-reports": "Access Reports",
  "create-user": "Create User",
  "edit-user": "Edit User",
  "delete-user": "Delete User",
  "assign-roles": "Assign Roles",
}
const styles = stylex.create({ nested: { marginInlineStart: space.s4 } })
export default function CheckboxGroupNested() {
  const controlsId = useId()
  const [value, setValue] = useState<string[]>([])
  return (
    <Field>
      <CheckboxGroup
        aria-label="User Permissions"
        allValues={permissions}
        value={value}
        onValueChange={setValue}
      >
        <FieldItem>
          <FieldLabel>
            <Checkbox parent render={(props) => <span {...props} aria-controls={controlsId} />} />
            User Permissions
          </FieldLabel>
        </FieldItem>
        <VStack id={controlsId} gap={3} xstyle={styles.nested}>
          {["view-dashboard", "access-reports"].map((permission) => (
            <FieldItem key={permission}>
              <FieldLabel>
                <Checkbox value={permission} />
                {labels[permission]}
              </FieldLabel>
            </FieldItem>
          ))}
          <CheckboxGroup
            aria-label="Manage Users"
            allValues={management}
            value={value.filter((v) => management.includes(v))}
            onValueChange={(next) =>
              setValue((current) => [...current.filter((v) => !management.includes(v)), ...next])
            }
          >
            <FieldItem>
              <FieldLabel>
                <Checkbox parent />
                Manage Users
              </FieldLabel>
            </FieldItem>
            <VStack gap={3} xstyle={styles.nested}>
              {management.map((permission) => (
                <FieldItem key={permission}>
                  <FieldLabel>
                    <Checkbox value={permission} />
                    {labels[permission]}
                  </FieldLabel>
                </FieldItem>
              ))}
            </VStack>
          </CheckboxGroup>
        </VStack>
      </CheckboxGroup>
    </Field>
  )
}
