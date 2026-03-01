import React from 'react'

const Header = () => {
    return (
        <header className='header'>
            <div className='container'>
                <div className='header-left'>
                    <div className='header-logo'>
                        <h1>Nitec</h1>
                    </div>
                    <div className='search-bar'>
                        <input type='text' placeholder='Search products...' />
                        <button><i class="fa-solid fa-magnifying-glass"></i></button>
                    </div>
                </div>
                <div className='header-actions'>
                    <button>Cart</button>
                    <button>Wishlist</button>
                    <button>Profile</button>
                </div>
            </div>
        </header>
    )
}

export default Header