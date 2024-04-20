import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { AiOutlineUser } from "react-icons/ai";
import { FaWpforms, FaCcAmazonPay, FaEye, FaUserGear } from "react-icons/fa6";
import { MdExitToApp } from "react-icons/md";
import styles from './Profile.module.scss'
import Image from "next/image";

export function Profile() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost">
          <AiOutlineUser size={25} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" >
        <div className="w-full rtl:flex rtl:flex-row-reverse ltr:flex gap-2 items-center " >
          <Image src='/assets/users/1.jpg' alt="user" width={60} height={60}  className="relative overflow-hidden rounded-full  max-[60px] max-h-[60px]" />
          <div className="flex flex-col gap-1" >
            <h1>user one</h1>
            <sub>web developer</sub>
          </div>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>Informations</DropdownMenuSubTrigger>
            <DropdownMenuPortal>
              <DropdownMenuSubContent>
                <DropdownMenuItem className={styles.dropdownItem} >
                  Edit
                  <DropdownMenuShortcut>
                    <FaWpforms size={22} />
                  </DropdownMenuShortcut>
                </DropdownMenuItem>
                <DropdownMenuItem className={styles.dropdownItem} >
                  View
                  <DropdownMenuShortcut>
                    <FaEye size={22} />
                  </DropdownMenuShortcut>
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuPortal>
          </DropdownMenuSub>
          <DropdownMenuItem className={styles.dropdownItem} >
            Financial
            <DropdownMenuShortcut>
              <FaCcAmazonPay size={22} />
            </DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem className={styles.dropdownItem} >Team</DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>Invite users</DropdownMenuSubTrigger>
            <DropdownMenuPortal>
              <DropdownMenuSubContent>
                <DropdownMenuItem className={styles.dropdownItem} >Email</DropdownMenuItem>
                <DropdownMenuItem className={styles.dropdownItem} >Message</DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuPortal>
          </DropdownMenuSub>
          <DropdownMenuItem className={styles.dropdownItem} >
            New Team
            <DropdownMenuShortcut>⌘+T</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem className={styles.dropdownItem} >
          Log out
          <DropdownMenuShortcut>
          <MdExitToApp size={22} />
          </DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu >
  )
}
