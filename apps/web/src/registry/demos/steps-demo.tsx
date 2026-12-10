import { Step, Steps } from "@ui/base/steps"
import { Text } from "@ui/base/text"
import { VStack } from "@ui/base/stack"
import { widths } from "@ui/theme/widths"

const steps = [
  {
    title: "Install the packages",
    body: "Add StyleX, Base UI and the fonts to the project.",
  },
  {
    title: "Configure the compiler",
    body: "Put the StyleX plugin first in the Vite config.",
  },
  {
    title: "Add a component",
    body: "Run the CLI, or paste the source from its page.",
  },
]

export default function StepsDemo() {
  return (
    <Steps xstyle={widths.sm}>
      {steps.map((step) => (
        <Step key={step.title}>
          <VStack gap={1}>
            <Text weight="medium">{step.title}</Text>
            <Text size="sm" tone="muted">
              {step.body}
            </Text>
          </VStack>
        </Step>
      ))}
    </Steps>
  )
}
