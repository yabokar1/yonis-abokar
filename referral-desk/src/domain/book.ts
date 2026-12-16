import { DAY, type Desk, type Hour, type Modality, type Order } from "./types"

export function taken(desk: Desk, site: string, modality: Modality, hour: Hour): boolean {
  return desk.orders.some(
    (order) => order.site === site && order.modality === modality && order.hour === hour,
  )
}

export function addOrder(
  desk: Desk,
  order: Omit<Order, "orderId">,
): { desk: Desk; orderId: string } {
  const orderId = `ORD-${desk.nextId}`
  return {
    orderId,
    desk: {
      nextId: desk.nextId + 1,
      orders: [...desk.orders, { ...order, orderId }],
    },
  }
}

export function slotLabel(site: string, modality: Modality, hour: Hour): string {
  return `${site} ${modality} · ${DAY} ${hour}`
}
