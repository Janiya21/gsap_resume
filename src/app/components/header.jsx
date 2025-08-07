import React from 'react'

const header = () => {
  return (
    <div>
      <header>
        <div className="logo">
            <Link href="/">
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

export default header
