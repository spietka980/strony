import { randomUUID } from "crypto";
import { z } from "zod";
import { db } from "./db";
import {
  calcDeliveryFee,
  deliveryConfig,
  isPostalCodeAllowed,
} from "./config";

export const createOrderSchema = z.object({
  customerName: z.string().min(2),
  customerEmail: z.string().email(),
  customerPhone: z.string().min(9),
  deliveryType: z.enum(["delivery", "pickup"]),
  street: z.string().nullable(),
  city: z.string().nullable(),
  postalCode: z.string().nullable(),
  notes: z.string().nullable(),
  items: z
    .array(
      z.object({
        menuItemId: z.string(),
        quantity: z.number().int().min(1).max(20),
      }),
    )
    .min(1),
});

export async function createOrderFromPayload(
  input: z.infer<typeof createOrderSchema>,
) {
  const menuItems = await db.menuItem.findMany({
    where: {
      id: { in: input.items.map((i) => i.menuItemId) },
      available: true,
    },
  });

  if (menuItems.length !== input.items.length) {
    throw new Error("Niektóre pozycje menu są niedostępne");
  }

  let subtotalGrosze = 0;
  const orderLines: {
    menuItemId: string;
    name: string;
    quantity: number;
    unitPriceGrosze: number;
  }[] = [];

  for (const line of input.items) {
    const item = menuItems.find((m) => m.id === line.menuItemId)!;
    orderLines.push({
      menuItemId: item.id,
      name: item.name,
      quantity: line.quantity,
      unitPriceGrosze: item.priceGrosze,
    });
    subtotalGrosze += item.priceGrosze * line.quantity;
  }

  const minGrosze = deliveryConfig.minOrderPln * 100;
  if (subtotalGrosze < minGrosze) {
    throw new Error(
      `Minimalna wartość zamówienia to ${deliveryConfig.minOrderPln} PLN`,
    );
  }

  if (input.deliveryType === "delivery") {
    if (!input.postalCode || !isPostalCodeAllowed(input.postalCode)) {
      throw new Error("Nie dostarczamy pod ten adres");
    }
  }

  const deliveryGrosze =
    input.deliveryType === "delivery"
      ? calcDeliveryFee(subtotalGrosze / 100) * 100
      : 0;
  const totalGrosze = subtotalGrosze + deliveryGrosze;

  const order = await db.order.create({
    data: {
      status: "pending",
      customerName: input.customerName,
      customerEmail: input.customerEmail,
      customerPhone: input.customerPhone,
      deliveryType: input.deliveryType,
      street: input.street,
      city: input.city,
      postalCode: input.postalCode,
      notes: input.notes,
      subtotalGrosze,
      deliveryGrosze,
      totalGrosze,
      p24SessionId: randomUUID(),
      items: {
        create: orderLines.map((l) => ({
          menuItemId: l.menuItemId,
          name: l.name,
          quantity: l.quantity,
          unitPriceGrosze: l.unitPriceGrosze,
        })),
      },
    },
    include: { items: true },
  });

  return order;
}
