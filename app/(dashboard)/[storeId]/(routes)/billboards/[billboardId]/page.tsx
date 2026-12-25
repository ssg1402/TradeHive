import prismadb from "@/lib/prismadb";

import { BillboardForm } from "./components/billboard-form";

interface BillBoardsPageProps {
  params: Promise<{
    storeId: string;
    billboardId: string;
  }>;
}

const BillBoardsPage = async ({ params }: BillBoardsPageProps) => {
  const { billboardId } = await params;
  const billboard = await prismadb.billboard.findUnique({
    where: {
      id: billboardId,
    },
  });

  return (
    <div className="flex-col">
      <div className="flex-1 space-y-4 p-8 pt-6">
        <BillboardForm initialData={billboard} />
      </div>
    </div>
  );
};
export default BillBoardsPage;
