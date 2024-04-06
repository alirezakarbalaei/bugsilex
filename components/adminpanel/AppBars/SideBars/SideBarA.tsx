"use client"
import { useEffect, useState } from 'react';
import styles from './SideBarA.module.scss';
import { AiOutlineMenu } from "react-icons/ai";
import { sideBarData } from './sidebarData';
import { motion, AnimatePresence } from "framer-motion";
import Link from 'next/link';
import { useAppSelector, useAppDispatch } from '@/redux/hooks';
import { selectSidebarStates, setCollapsed } from '@/redux/features/sidebarSlice';
import { animateVariants } from './animateVariants';


const SideBarA = () => {
  const {initial, animate, exit, transition} = animateVariants
  const dispatch = useAppDispatch();
  const {collapsed} = useAppSelector(selectSidebarStates);


  useEffect(() => {
    console.log('sidebar states: ', collapsed);
  },[collapsed]);

  return (
    <AnimatePresence>
      { collapsed && <motion.div
      initial={initial}
      animate={animate}
      exit={exit}
      transition={transition}
      className={styles.wrapper} >
        <div className={styles.top} >
          <div className={styles.logo} >Logo</div>
          <div className={styles.toggleMenu} onClick={() => dispatch(setCollapsed())} >
        <AiOutlineMenu />
          </div>
        </div>
        <div className={styles.center} >
          {sideBarData?.map((item:any, idx:number) => {
            return (
              <div key={idx} >{item?.name}</div>
            )
          })}
        </div>
        <div className={styles.bottom} >
          All Rights Reserved
        </div>
      </motion.div>}
    </AnimatePresence>
  )
}

export default SideBarA
