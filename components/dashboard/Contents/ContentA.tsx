"use client"
import { FC, ReactNode, useEffect } from 'react';
import styles from './ContentA.module.scss'
import { TopBarA, BottomBarA, SideBarA } from '@/components/dashboard'
import { useSession } from 'next-auth/react';
import { TracingBeam } from '@/components/ui/tracing-beam';


interface ComponentProps {
    children: ReactNode;
}

const ContentA: FC<ComponentProps> = ({ children }) => {
    const { data: session } = useSession();

    useEffect(() => {
        console.log('session csr: ', session)
    }, [session])

    return (
        <div className={styles.wrapper} >
            <SideBarA />
            <div className={styles.middleWrapper}>
                <TopBarA />
                <div className={styles.contentContainer} >
                    <TracingBeam className='h-screen' >
                        {children}
                    </TracingBeam>
                </div>
                <BottomBarA />
            </div>
        </div>
    )
}

export default ContentA





