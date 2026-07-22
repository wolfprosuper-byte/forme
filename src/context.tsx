import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { translateKey, translateText, type TranslationKey } from './i18n'
import type { Locale, Product } from './types'

type UiContextValue = {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: (key: TranslationKey) => string
  tx: (text: string) => string
  searchOpen: boolean
  setSearchOpen: (open: boolean) => void
  menuOpen: boolean
  setMenuOpen: (open: boolean) => void
  inquiryProduct?: Product
  inquiryOpen: boolean
  openInquiry: (product?: Product) => void
  closeInquiry: () => void
}

const UiContext = createContext<UiContextValue | null>(null)

export function UiProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>('en')
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [inquiryOpen, setInquiryOpen] = useState(false)
  const [inquiryProduct, setInquiryProduct] = useState<Product>()

  const value = useMemo<UiContextValue>(() => ({
    locale,
    setLocale,
    t: (key) => translateKey(locale, key),
    tx: (text) => translateText(locale, text),
    searchOpen,
    setSearchOpen,
    menuOpen,
    setMenuOpen,
    inquiryOpen,
    inquiryProduct,
    openInquiry: (product) => {
      setInquiryProduct(product)
      setInquiryOpen(true)
    },
    closeInquiry: () => {
      setInquiryOpen(false)
      window.setTimeout(() => setInquiryProduct(undefined), 300)
    },
  }), [locale, searchOpen, menuOpen, inquiryOpen, inquiryProduct])

  return <UiContext.Provider value={value}>{children}</UiContext.Provider>
}

export function useUi() {
  const context = useContext(UiContext)
  if (!context) throw new Error('useUi must be used within UiProvider')
  return context
}
