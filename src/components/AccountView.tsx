import { normalizeProductName } from "@/lib/productName";
import { LayoutDashboard, LogOut, Package, ShoppingBag, User } from "lucide-react";
import { Button } from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import { Page } from "@/components/ui/Page";
import PageHeader from "@/components/ui/PageHeader";

export interface AccountOrderItem {
  id: string;
  name: string;
  size: string | null;
  quantity: number;
  price: number;
}

export interface AccountOrder {
  id: string;
  status: string;
  total: number;
  createdAt: Date;
  items: AccountOrderItem[];
}

interface AccountViewProps {
  name: string;
  email: string;
  credits: number;
  isAdmin: boolean;
  orders: AccountOrder[];
  signOutAction: () => Promise<void>;
}

/** Small uppercase caption above a value. */
const CAPTION = "text-2xs font-bold uppercase tracking-widest text-neutral-500";
const CARD_TITLE = "flex items-center gap-3 text-xs font-black uppercase tracking-widest";

const formatPeso = (amount: number) => `₱${amount.toLocaleString("en-PH")}`;

const formatDate = (date: Date) =>
  new Date(date).toLocaleDateString("en-PH", { year: "numeric", month: "short", day: "numeric" });

/** Everything the account page shows. The page itself only loads the data. */
export default function AccountView({
  name,
  email,
  credits,
  isAdmin,
  orders,
  signOutAction
}: AccountViewProps) {
  return (
    <Page>
      <PageHeader
        title="The Code"
        intro={`Welcome back, ${name}`}
        back={{ href: "/", label: "Back to home" }}
      >
        <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
          {isAdmin && (
            <Button href="/admin" variant="link">
              <LayoutDashboard size={16} aria-hidden="true" />
              Dashboard
            </Button>
          )}
          <form action={signOutAction}>
            <Button type="submit" variant="link">
              <LogOut size={16} aria-hidden="true" />
              Sign Out
            </Button>
          </form>
        </div>
      </PageHeader>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <section className="border border-neutral-200 bg-neutral-50 p-6 md:p-8 lg:col-span-2">
          <h2 className={`${CARD_TITLE} mb-6`}>
            <ShoppingBag size={16} aria-hidden="true" /> Order History
          </h2>

          {orders.length === 0 ? (
            <EmptyState
              compact
              title="No orders yet"
              message="Your orders will show up here once you place one."
              action={{ href: "/store", label: "Go to the store" }}
            />
          ) : (
            <ul className="space-y-6">
              {orders.map((order) => {
                const shortId = `#${order.id.slice(-8).toUpperCase()}`;

                return (
                  <li
                    key={order.id}
                    aria-label={`Order ${shortId}`}
                    className="space-y-4 border border-neutral-200 bg-white p-4 md:p-6"
                  >
                    <div className="flex items-start justify-between gap-4 border-b border-neutral-100 pb-4">
                      <div>
                        <p className={`${CAPTION} mb-1`}>Order ID</p>
                        <p className="text-sm font-black uppercase">{shortId}</p>
                      </div>
                      <div className="text-right">
                        <p className={`${CAPTION} mb-1`}>Status</p>
                        <span className="inline-block bg-neutral-100 px-2 py-1 text-2xs font-black uppercase tracking-widest">
                          {order.status}
                        </span>
                      </div>
                    </div>

                    <ul className="space-y-3">
                      {order.items.map((item) => (
                        <li
                          key={item.id}
                          className="flex items-start justify-between gap-4 text-sm"
                        >
                          <span className="flex min-w-0 items-start gap-2">
                            <Package
                              size={14}
                              aria-hidden="true"
                              className="mt-1 shrink-0 text-neutral-400"
                            />
                            <span className="font-medium">
                              {`${normalizeProductName(item.name)}${item.size ? ` (${item.size})` : ""} x ${item.quantity}`}
                            </span>
                          </span>
                          <span className="shrink-0 font-black">{formatPeso(item.price)}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex items-center justify-between gap-4 border-t border-neutral-100 pt-4">
                      <p className={CAPTION}>{formatDate(order.createdAt)}</p>
                      <p className="flex items-baseline gap-2">
                        <span className={CAPTION}>Total</span>
                        <span className="font-display text-lg font-black italic tracking-tight">
                          {formatPeso(order.total)}
                        </span>
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <section className="h-fit border border-neutral-200 p-6 md:p-8">
          <h2 className={`${CARD_TITLE} mb-6 border-b border-neutral-100 pb-4`}>
            <User size={16} aria-hidden="true" /> Profile Details
          </h2>
          <dl className="space-y-4">
            <div>
              <dt className={`${CAPTION} mb-1`}>Name</dt>
              <dd className="text-sm font-bold">{name}</dd>
            </div>
            <div>
              <dt className={`${CAPTION} mb-1`}>Email</dt>
              <dd className="break-all text-sm font-bold">{email}</dd>
            </div>
            <div className="border-t border-neutral-100 pt-6">
              <dt className={`${CAPTION} mb-1`}>Culture Credits</dt>
              <dd className="font-display text-2xl font-black italic tracking-tight">
                {formatPeso(credits)}
              </dd>
              <dd className="mt-2 text-sm text-neutral-500">Earn 5% credits on every order.</dd>
            </div>
          </dl>
        </section>
      </div>
    </Page>
  );
}
