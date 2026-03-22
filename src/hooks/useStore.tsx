// hooks.ts dosyası
import { type TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux'
import type { RootState, AppDispatch } from '../redux/store' // Senin store dosyan

// Tabancamız: Aksiyon fırlatırken TS bize kızmasın diye
export const useAppDispatch = () => useDispatch<AppDispatch>()

// Hortumumuz: Veri çekerken otomatik tamamlama çalışsın diye
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector