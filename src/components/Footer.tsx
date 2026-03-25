import Link from 'next/link'
import React from 'react'

const Footer = () => {
  return (
    <div className="h-1/2 p-4 lg:p-20 xl:p-40 md:h-24 text-red-500 flex items-center justify-between">
<Link href='/' className="font-bold">IMRANO</Link>
<p> ALL RIGHTS RESERVED</p>
    </div>
  )
}

export default Footer