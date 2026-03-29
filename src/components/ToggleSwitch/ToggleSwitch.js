import React, {useContext} from "react";
import StyleContext from "../../contexts/StyleContext";
import "./ToggleSwitch.scss";

const ToggleSwitch = () => {
  const {isDark, changeTheme} = useContext(StyleContext);

  return (
    <label className="switch" aria-label="Toggle color theme">
      <input type="checkbox" checked={isDark} onChange={changeTheme} />
      <span className="slider">
        <span className="slider-copy">{isDark ? "Dark" : "Light"}</span>
      </span>
    </label>
  );
};

export default ToggleSwitch;
