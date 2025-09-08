export async function list(user: { sub: string; role: string }) {
  if (user.role === "admin") {
    return prisma.product.findMany();
  }
  return prisma.product.findMany({ where: { sellerId: user.sub } });
}

export async function create(sellerId: string, data: any) {
  return prisma.product.create({ data: { ...data, sellerId } });
}

export async function update(
  user: { sub: string; role: string },
  id: string,
  data: any
) {
  const product = await prisma.product.findUnique({ where: { id } });
  if (!product) throw new Error("Not found");
  if (user.role !== "admin" && product.sellerId !== user.sub) {
    throw new Error("Forbidden");
  }
  return prisma.product.update({ where: { id }, data });
}

export async function remove(id: string) {
  return prisma.product.delete({ where: { id } });
}
