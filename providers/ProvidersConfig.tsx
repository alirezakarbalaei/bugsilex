"use client"
import { ReactNode, FC } from 'react';
import { SessionProvider } from 'next-auth/react'

interface Props {
    children: ReactNode;
  }

const ProvidersConfig:FC<Props> = ({children}) => {
  return (
    <SessionProvider>
      {children}
    </SessionProvider>
  )
}

export default ProvidersConfig
