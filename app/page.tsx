import { ChatPanel } from "@/components/chat/ChatPanel"
import { SplitView } from "@/components/layout/SplitView"
import { WorkspacePanel } from "@/components/workspace/WorkspacePanel"

export default function Page() {
  return (
    <main className="h-screen w-screen overflow-hidden bg-background align-middle">
      <SplitView
        left={<ChatPanel />}
        right={<WorkspacePanel />}
      />
    </main>
  )
}
