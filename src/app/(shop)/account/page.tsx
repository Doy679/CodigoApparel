import { auth, signOut } from "@/auth";
import { redirect } from "next/navigation";
import AccountView from "@/components/AccountView";
import { db } from "@/lib/db";

export default async function AccountPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  const orders = await db.order.findMany({
    where: {
      userId: session.user.id
    },
    include: {
      items: true
    },
    orderBy: {
      createdAt: "desc"
    }
  });

  const user = await db.user.findUnique({
    where: { id: session.user.id },
    select: { credits: true }
  });

  return (
    <AccountView
      name={session.user.name ?? ""}
      email={session.user.email ?? ""}
      credits={user?.credits || 0}
      isAdmin={session.user.role === "admin"}
      orders={orders}
      signOutAction={async () => {
        "use server";
        await signOut();
      }}
    />
  );
}
