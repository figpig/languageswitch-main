import React, { createContext, useContext, useReducer, useMemo } from 'react'
import { translations } from './i18n.js'

const LanguageStateContext = createContext(null)
const LanguageDispatchContext = createContext(null)

const initialState = {
  lang: 'fi'
}

function reducer(state, action) {
  switch (action.type) {
    case 'SET_LANGUAGE':
      return { ...state, lang: action.payload }
    default:
      return state
  }
}

export function LanguageProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)
  const value = useMemo(() => ({ state, dispatch }), [state])

  return (
    <LanguageStateContext.Provider value={value}>
      {children}
    </LanguageStateContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageStateContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}

export function useTranslations() {
  const { state } = useLanguage()
  return translations[state.lang]
}
