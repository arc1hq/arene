import { useCallback, useSyncExternalStore } from "react"
import { Button } from "@ui/base/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@ui/base/dialog"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@ui/base/drawer"
import { Input } from "@ui/base/input"
import { Label } from "@ui/base/label"
import { VStack } from "@ui/base/stack"

function useMediaQuery(query: string) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query)
      list.addEventListener("change", onChange)
      return () => list.removeEventListener("change", onChange)
    },
    [query],
  )

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  )
}

function ProfileFields() {
  return (
    <VStack gap={4}>
      <VStack gap={2}>
        <Label htmlFor="responsive-email">Email</Label>
        <Input id="responsive-email" type="email" defaultValue="rudro@arc1.io" />
      </VStack>
      <VStack gap={2}>
        <Label htmlFor="responsive-username">Username</Label>
        <Input id="responsive-username" defaultValue="@rudro" />
      </VStack>
    </VStack>
  )
}

export default function DrawerResponsive() {
  const isDesktop = useMediaQuery("(width >= 48rem)")

  if (isDesktop) {
    return (
      <Dialog>
        <DialogTrigger render={<Button variant="outline" />}>Edit profile</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>Narrow the window to get the drawer instead.</DialogDescription>
          </DialogHeader>
          <ProfileFields />
          <DialogFooter>
            <Button>Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Drawer showSwipeHandle>
      <DrawerTrigger render={<Button variant="outline" />}>Edit profile</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Edit profile</DrawerTitle>
          <DrawerDescription>Widen the window to get the dialog instead.</DrawerDescription>
        </DrawerHeader>
        <VStack padding={4}>
          <ProfileFields />
        </VStack>
        <DrawerFooter>
          <DrawerClose render={<Button variant="secondary" />}>Cancel</DrawerClose>
          <Button>Save changes</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
