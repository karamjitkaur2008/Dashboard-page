import { useContext } from "react";
import LanguageContext from "../../../LanguageContext/LanguageContext";

const LanguageBox = () => {
  const lang = useContext(LanguageContext);

  return (
    <div className="box">
      <h3>Selected Language:</h3>
      <p>{lang}</p>
    </div>
  );
};

export default LanguageBox;
