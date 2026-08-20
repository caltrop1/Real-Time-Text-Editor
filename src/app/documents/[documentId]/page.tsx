import { Editor } from "./editor";
import { ToolBar } from "./toolbar";
interface DocumentIdPageProps {
  params: Promise<{ documentId: string }>;
}
const DocumentPage = async ({ params }: DocumentIdPageProps) => {
  return (
    <div className="min-h-screen bg-[#FAFBFD]">
      <ToolBar />
      <Editor />
    </div>
  );
};

export default DocumentPage;
