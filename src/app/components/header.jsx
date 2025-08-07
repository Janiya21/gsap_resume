import React from 'react'
import Link from 'next/link'

const Header = () => {
  return (
    <div>
      <header>
        <div className="logo py-6 px-10 flex items-center gap-20">
            <Link href="/home">
                Home
            </Link>
            <Link href="/about">
                About
            </Link>
            <Link href="/contact">
                Contact
            </Link>
        </div>
      </header>
    </div>
  )
}

export default Header
