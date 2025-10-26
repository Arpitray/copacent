import React from 'react'

function Layout(props) {
    const { children } = props
  return (
    <>
        <header>
            <h1 className='text-gradient'>Copacetic</h1>
        </header>
        <main>
            {children}
        </main>
        <footer>
            <small>© 2024 Copacetic. All rights reserved.</small>
            <a target='_blank' href="/"></a>
            <i className="fa-brands fa-github-alt"></i>
        </footer>
    </>
  )
}

export default Layout