import prisma from '../../../../lib/prisma';
import { getAuthedUser } from '../../../../lib/requireAuth';

export async function POST(req) {
  const user = await getAuthedUser();
  if (!user) return Response.json({ ok:false, error:'not authenticated' }, { status: 401 });

  const { productId, quantity, frequency, address, city, payment } = await req.json();
  if (!productId || !quantity || !frequency || !address || !city) return Response.json({ ok:false, error:'missing fields' }, { status: 400 });

  const next = new Date();
  if (frequency === 'WEEKLY') next.setDate(next.getDate() + 7);
  else next.setMonth(next.getMonth() + 1);

  const sub = await prisma.subscription.create({
    data: {
      userId: user.id, productId, quantity, frequency, address, city, payment: payment === 'ONLINE' ? 'ONLINE' : 'COD', nextDelivery: next
    }
  });
  return Response.json({ ok:true, subscriptionId: sub.id });
}
