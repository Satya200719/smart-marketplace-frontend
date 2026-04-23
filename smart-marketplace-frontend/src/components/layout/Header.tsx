import "../../index.css";
export default function Header() {
  return (
    <div className="header">
      <header>
        <div className="logo">Logo</div>
        <input type="text" placeholder="Search" />
        <div className="right">
          <div className="cart">Cart</div>
          <div className="profile">Profile</div>
        </div>
      </header>
    </div>
  );
}
