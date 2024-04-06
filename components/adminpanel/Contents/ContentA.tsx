"use client"
import { FC, ReactNode, useEffect } from 'react';
import styles from './ContentA.module.scss'
import { TopBarA, BottomBarA, SideBarA } from '@/components/adminpanel'
import { useSession } from 'next-auth/react';


interface ComponentProps {
    children: ReactNode;
}

const ContentA: FC<ComponentProps> = ({ children }) => {
  const {data:session} = useSession();

  useEffect(() => {
    console.log('session csr: ',session)
  },[session])
    
    return (
        <div className={styles.wrapper} >
                <SideBarA />
            <div className={styles.middleWrapper}>
            <TopBarA />
            Client side session:
                <div className={styles.contentContainer} >{children}</div>
            <BottomBarA />
            </div>
        </div>
    )
}

export default ContentA
