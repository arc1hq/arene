"use client"

import { useState } from "react"
import { Button } from "@ui/base/button"
import { HStack } from "@ui/base/stack"
import { CloudArrowUpIcon } from "@phosphor-icons/react/dist/csr/CloudArrowUp"

export default function ButtonLoading() {
  const [deploying, setDeploying] = useState(false)

  return (
    <HStack align="center" gap={2} wrap="wrap">
      <Button
        loading={deploying}
        iconPosition="start"
        onClick={() => {
          setDeploying(true)
          setTimeout(() => setDeploying(false), 2000)
        }}
      >
        <CloudArrowUpIcon aria-hidden="true" />
        Deploy
      </Button>
      <Button variant="outline" loading>
        Saving changes
      </Button>
    </HStack>
  )
}
