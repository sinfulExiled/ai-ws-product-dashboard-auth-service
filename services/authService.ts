const JWT_SECRET = process.env.JWT_SECRET || "supersecret";
const REFRESH_SECRET = process.env.REFRESH_SECRET || "refreshsecret";

export function generateTokens(user: { id: string; role: string }) {
  const accessToken = jwt.sign({ sub: user.id, role: user.role }, JWT_SECRET, {
    expiresIn: "15m",
  });

  const refreshToken = jwt.sign({ sub: user.id }, REFRESH_SECRET, {
    expiresIn: "7d",
  });

  return { accessToken, refreshToken };
}

export async function register(
  email: string,
  password: string,
  role = "seller"
) {
  const hashed = await bcrypt.hash(password, 10);
  return prisma.user.create({
    data: { email, password: hashed, role },
  });
}

export async function login(email: string, password: string) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw new Error("Invalid credentials");

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) throw new Error("Invalid credentials");

  const tokens = generateTokens(user);
  return {
    ...tokens,
    user: { id: user.id, email: user.email, role: user.role },
  };
}

export function refreshToken(token: string) {
  try {
    const payload = jwt.verify(token, REFRESH_SECRET) as { sub: string };
    return generateTokens({ id: payload.sub, role: "seller" }); // fetch role if needed
  } catch {
    throw new Error("Invalid refresh token");
  }
}
