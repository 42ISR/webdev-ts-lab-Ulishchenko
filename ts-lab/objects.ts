type OrderStatus = "new" | "cooking" | "delivering" | "done" | "cancelled"

interface IMenuItem { readonly id: string 
title: string
price: number
tags?: string[]
label(): string
}

const menu: IMenuItem[] = [
  {
id: "m1",
title: "Балерина Капучино",
price: 250,
label() {
    return `${this.title} — ${this.price} ₽`
},
},
  {
id: "m2",
title: "Тун Тун Тун Круассан",
price: 180,
label() {
    return `${this.title} — ${this.price} ₽`
},
},
  {
id: "m3",
title: "СлаваКПСС Чизкейк",
price: 320,
label() {
    return `${this.title} — ${this.price} ₽`
},
},
]

console.log(menu[0].label())
console.log(menu[1].label())
console.log(menu[2].label())

interface IOrderItem {
menuItemId: string
title: string
price: number
quantity: number
comment?: string
}

function itemTotal(item: IOrderItem): number { return item.price * item.quantity }

const pozitsiya: IOrderItem = {
menuItemId: "m1",
title: "Капучино",
price: 250,
quantity: 2,
}
console.log(itemTotal(pozitsiya))

interface ICustomer {
name: string
phone: string
}

interface IOrder {
  id: string
  customer: ICustomer
  items: IOrderItem[]
  status: OrderStatus
  createdAt: string
}

function orderTotal(order: IOrder): number {
  let summa = 0
  for (const item of order.items) {
    summa = summa + item.price * item.quantity
  }
  return summa
}

const zakaz: IOrder = {
  id: "o1",
  customer: { name: "Анначка", phone: "+8 800 555-35-35" },
  items: [
    { menuItemId: "m1", title: "Балерина Капучино", price: 250, quantity: 2 },
    { menuItemId: "m2", title: "Тун Тун Тун Круассан", price: 180, quantity: 1 },
  ],
  status: "new",
  createdAt: "2026-11-24T10:00:00",
}

console.log(orderTotal(zakaz))

const { id, status: statusZakaza, customer: { name: imya } } = zakaz
const { title, comment = "без комментария" } = zakaz.items[0]

console.log(id, statusZakaza, imya)
console.log(title, comment)

function canAfford(wallet: { balance: number }, price: number): boolean {
  if (wallet.balance >= price) {
    return true
  }
  return false
}

const wallet = { balance: 500, currency: "RUB" }

console.log(canAfford(wallet, 300))




