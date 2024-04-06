// @ts-nocheck
import React from 'react'
import { TopBarA, BottomBarA, SideBarA, ContentA } from '@/components/adminpanel'

const layout = ({children}) => {
  return (
    <div>
        <ContentA>
          {children}
        </ContentA>
    </div>
  )
}

export default layout
