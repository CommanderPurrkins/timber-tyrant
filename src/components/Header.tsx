import "../styles/Header.css"

const Header = () => {
  return (
    <>
      <header>
        <div className="header-container">
          <nav className="header-nav">
            <a href="" className="nav-link">Main Menu</a>
            <a href="" className="nav-link">Menu</a>
            <a href="" className="nav-link">Inventory</a>
            <a href="" className="nav-link">Archivement</a>
            <a href="" className="nav-link">Bonus</a>
          </nav>

          <div className="header-button-container">
            <button className="header-button-1" />
            <button className="header-button-2" />
            <button className="header-button-3" />
            <button className="header-button-4" />
            <button className="header-button-5" />
            <button className="header-button-6" />
          </div>
        </div>
      </header>
    </>
  )
}

export default Header