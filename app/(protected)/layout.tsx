import { SessionProvider } from "next-auth/react";
import { auth } from "@/auth";
import { Inter } from "next/font/google";
import Header from "@/components/shared/header";

const inter = Inter({ subsets: ["latin"] });

interface ProtectedLayoutProps {
  children: React.ReactNode;
}

const ProtectedLayout = async ({ children }: ProtectedLayoutProps) => {
  const session = await auth();

  return (
    <SessionProvider session={session}>
      <Header />
      <div className="h-full md:overflow-hidden">
        <div className={`${inter.className} md:flex md:flex-row`}>
          <div className="md:flex-1 m-1 w-full md:overflow-hidden">
            {children}
          </div>
        </div>
      </div>
    </SessionProvider>
  );
};

export default ProtectedLayout;
