
import type { Variants, Transition } from "framer-motion"

export const animateVariants = {
    initial:{
        position:'relative',
        width:'0px',
        left:'-210px'
    } as Variants,
    animate: {
        position:'relative',
        width:'210px',
        left:'0'
    } as Variants,
    exit:{
        position:'relative',
        width:'0px',
        left:'-210px'
    } as Variants,
    transition: {
        duration:.4
    } as Transition
}