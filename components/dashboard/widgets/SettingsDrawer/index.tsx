"use client"
import {FC, ReactNode} from "react"
import { useMediaQuery } from 'react-responsive'
import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { MdOutlineClose } from "react-icons/md";


interface ComponentsProps {
  text?: string
  icon?: React.ReactNode
}

export const SettingsDrawer: React.FC<ComponentsProps> = ({ text, icon }) => {
  const isTabletOrMobile = useMediaQuery({ maxWidth: 1224 })

  return (
    <Drawer direction="right" snapPoints={isTabletOrMobile ? [1] : [.5]} >
      <DrawerTrigger asChild>
        {/* <Button variant="outline">Open Drawer</Button> */}
        <Button variant="ghost">
          {text && text}
          {icon && icon}
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <div className="mx-auto w-[40%] h-screen max-w-sm">
          <DrawerHeader>
            <DrawerTitle>Theme Settings</DrawerTitle>
            <DrawerDescription>Set & save your personal theme Settings.</DrawerDescription>
          </DrawerHeader>
          <DrawerFooter>
            <Button>save</Button>
            <DrawerClose asChild>
              <Button variant="outline">
              <MdOutlineClose size={22} />
              </Button>
            </DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  )
}
