import { create } from 'zustand'
export const useCartStore = create((set, get) => ({
  items: [],
  addItem: (product) => {
    const items = get().items
    const exists = items.find(i => i.id === product.id)
    if (exists) {
      set({ items: items.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i) })
    } else {
      set({ items: [...items, { ...product, qty: 1 }] })
    }
  },
  removeItem: (id) => set({ items: get().items.filter(i => i.id !== id) }),
  clearCart: () => set({ items: [] }),
  total: () => get().items.reduce((a, i) => a + i.price * i.qty, 0)
}))
