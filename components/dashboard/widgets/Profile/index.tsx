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
import { AiOutlineMenu, AiOutlineSearch, AiOutlineBell, AiOutlineUser } from "react-icons/ai";
import { FaWpforms, FaCcAmazonPay, FaEye, FaUserGear   } from "react-icons/fa6";
import styles from './Profile.module.scss'
import { SettingsDrawer } from "../SettingsDrawer";

export function Profile() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost">
          <AiOutlineUser size={25} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>My Account</DropdownMenuLabel>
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
                <DropdownMenuSeparator />
                <DropdownMenuItem className={styles.dropdownItem} >More...</DropdownMenuItem>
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
          <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
