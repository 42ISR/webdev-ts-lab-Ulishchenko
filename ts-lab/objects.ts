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
title: "Капучино",
price: 250,
label() {
    return `${this.title} — ${this.price} ₽`
},
},
  {
id: "m2",
title: "Круассан",
price: 180,
label() {
    return `${this.title} — ${this.price} ₽`
},
},
  {
id: "m3",
title: "Чизкейк",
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