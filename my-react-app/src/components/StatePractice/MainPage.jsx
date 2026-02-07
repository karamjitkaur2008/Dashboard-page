import React, { useContext } from "react";
import LanguageContext from "../../../LanguageContext/LanguageContext";
import "./MainPage.css";

const MainPage = () => {
  const { language, setLanguage } = useContext(LanguageContext);

  const languages = [
    "English",
    "Punjabi",
    "Hindi",
    "Spanish",
    "French",
    "German",
    "Chinese",
    "Arabic",
    "Japanese",
    "Korean",
    
  ];

  return (
    <div className="main-container">
      <div className="language-box">
        <h2>Language Selector</h2>

        <h3>Selected: {language}</h3>

        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          {languages.map((lang, index) => (
            <option key={index} value={lang}>
              {lang}
            </option>
          ))}
        </select>

        <button onClick={() => alert(`Language selected: ${language}`)}>
          Confirm Language
        </button>
      </div>
    </div>
  );
};

export default MainPage;
