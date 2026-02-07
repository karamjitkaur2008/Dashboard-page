import { NavLink, Outlet } from "react-router-dom";

const ShopLayout = () => {
  return (
    <>
      <nav style={{ display: "flex", gap: "20px" }}>
        <NavLink to="clothes">Clothes</NavLink>
        <NavLink to="shoes">Shoes</NavLink>
        <NavLink to="electronics">Electronics</NavLink>
      </nav>

      <Outlet />
    </>
  );
};

export default ShopLayout;
