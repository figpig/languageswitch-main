import React from "react";
import {
  LanguageProvider,
  useLanguage,
  useTranslations,
} from "./LanguageContext.jsx";

function LanguageSelect() {
  const { state, dispatch } = useLanguage();
  const t = useTranslations();

  function onChange(e) {
    dispatch({ type: "SET_LANGUAGE", payload: e.target.value });
  }

  return (
    <div className="card">
      <label htmlFor="language" className="label">
        {t.label}
      </label>
      <select
        id="language"
        aria-label={t.label}
        value={state.lang}
        onChange={onChange}
      >
        <option value="fi">suomi (fi)</option>
        <option value="sv">svenska (sv)</option>
        <option value="en">english (en)</option>
      </select>

      <p className="current">
        <strong>{t.current}</strong> {state.lang}
      </p>
    </div>
  );
}

function Screen() {
  const t = useTranslations();
  return (
    <>
      <h1 className="title">{t.title}</h1>
      <LanguageSelect />
    </>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <div className="container">
        <Screen />
      </div>
    </LanguageProvider>
  );
}
