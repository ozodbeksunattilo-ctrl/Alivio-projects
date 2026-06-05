import React from 'react'
import './Header.css'

function Header() {
  return (
   <>
<header>
  <div className="container">
<nav> 
  <div className="alivio">
   <img src="./public/images/Logo.png" alt=""></img>
  </div>

<ol>
  <li><a href="">Why Alivio</a></li>
  <li><a href="">Solutions</a></li>
  <li><a href="">Community</a></li>
  <li><a href="">Pricing</a></li>
</ol>

<div className='Sign-in'>
 <a href="">Sign in</a>
 <button>Start Trial</button>

</div>


</nav>



  </div>
</header>
  <hr />






   </>
  )
}

export default Header