import React from 'react'

export const NavItem = ({icon: Icon, label, slug, handleMenu, menuActive}) => {
  
    return (
      <a href={`/${slug}`} className={`d-flex py-3 rounded-end align-items-center px-3 mb-3 text-decoration-none ${menuActive == slug ? 'menu-active' : 'icon-color'} `}  
                onClick={(e) => {
                  e.preventDefault(); 
                  handleMenu(slug);
                }}  >
        <Icon className='icon' />
        <span className='ms-2 fw-bolder'>{label}</span>
      </a>
    )
}
