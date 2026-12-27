import { Navigate, useParams } from "react-router-dom";
import Seo from "@/src/components/Seo";
import { useGroups } from "@/src/hooks/useGroups";
import { paths } from "@/src/routes/mainRoutes";
import AuthGate from "@/src/pages/chat/_components/AuthGate";
import ChatRoom from "@/src/pages/chat/_components/ChatRoom";
import ChatSidebar from "@/src/pages/chat/_components/ChatSidebar";
import "@/src/pages/chat/styles.scss";

function GroupChat({ groupId }: { groupId: string }) {
  // Loads groups too, so a direct link to /chat/:groupId still gets name + invite code.
  const { groups, groupsLoaded, error } = useGroups();
  const group = groups.find((g) => g.id === groupId);

  return (
    <div className="chat-layout">
      <ChatSidebar groups={groups} isLoading={!groupsLoaded} error={error} />
      <ChatRoom key={groupId} groupId={groupId} group={group} />
    </div>
  );
}

export default function ChatGroupPage() {
  const { groupId } = useParams();
  if (!groupId) return <Navigate to={paths.chat} replace />;

  return (
    <main className="chat-page">
      <Seo
        title="Chat room — Sevak Avetisyan"
        description="Real-time group chat room. React client with a NestJS + Socket.io backend."
      />
      <AuthGate>
        <GroupChat groupId={groupId} />
      </AuthGate>
    </main>
  );
}
