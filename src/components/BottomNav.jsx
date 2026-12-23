import { NavLink } from "react-router-dom";
import { Compass, Map, PlusCircle, User } from "lucide-react";
export default function BottomNav() {
  return (
    <nav className="bottom-nav">
      <NavLink to="/explore">
        <Compass size={19} />
        Explore
      </NavLink>
      <NavLink to="/map">
        <Map size={19} />
        Map
      </NavLink>
      <NavLink to="/create-sale">
        <PlusCircle size={19} />
        Post
      </NavLink>
      <NavLink to="/login">
        <User size={19} />
        Account
      </NavLink>
    </nav>
  );
}
