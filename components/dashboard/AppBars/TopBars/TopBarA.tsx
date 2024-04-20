"use client"
import styles from './TopBarA.module.scss';
import { motion } from 'framer-motion';
import { useAppSelector, useAppDispatch } from '@/redux/hooks';
import { selectSidebarStates, setCollapsed } from '@/redux/features/sidebarSlice';
import { AiOutlineMenu, AiOutlineSearch, AiOutlineBell, AiOutlineUser   } from "react-icons/ai";
import { Profile } from '../../widgets/Profile';
import { SettingsDrawer } from '../../widgets/SettingsDrawer';
import {  FaGear   } from "react-icons/fa6";


const TopBarA = () => {
  const dispatch = useAppDispatch();
  const {collapsed} = useAppSelector(selectSidebarStates);
  return (
    <div className={styles.wrapper} >
      <div>
      { !collapsed && <AiOutlineMenu className='cursor-pointer' onClick={() => dispatch(setCollapsed())} />}
      </div>
      <div className={styles.widgets} >
        <AiOutlineBell />
        <AiOutlineSearch />
        <Profile />
        <SettingsDrawer icon={<FaGear size={22} />} />
      </div>
    </div>
  )
}

export default TopBarA
