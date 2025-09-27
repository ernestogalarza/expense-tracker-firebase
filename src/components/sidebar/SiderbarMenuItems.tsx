'use client'

import Link from "next/link";
import { JSX } from "react";
import { usePathname } from "next/navigation";

interface Props {
    path: string;
    icon: JSX.Element;
    title:string;
}

export const SiderbarMenuItems = ({path,icon,title} : Props) => {
  return (
     <Link
        href={path}
          type="button"
          className="cursor-pointer flex items-center w-full p-3 rounded-lg text-start leading-tight transition-all hover:bg-blue-50 hover:bg-opacity-80 focus:bg-blue-50 focus:bg-opacity-80 active:bg-blue-50 active:bg-opacity-80 hover:text-blue-900 focus:text-blue-900 active:text-blue-900 outline-none"
        > 
         {icon} 
         
         <span className="pl-2">{title}</span>
         
        </Link>
  )
}
