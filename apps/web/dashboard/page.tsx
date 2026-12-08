
import {
  FolderGit2,
  BrainCircuit,
  MessageSquare,
  GitBranch,
  ArrowUpRight,
} from 'lucide-react'

export default function DashboardPage() {
  return (
    <div className="space-y-8 pt-10">

      
      <div>
        <h1 className="text-2xl text-white font-bold  text-center">
          Dashboard
        </h1>

        <p className="mt-1 text-xl text-white text-center">
          Welcome back! Here's your development overview.
        </p>
      </div>

     
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <div className="rounded-xl border border-white/10 bg-[#11141C] p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-400">
              Connected Repositories
            </p>
            <FolderGit2 className="text-blue-400" size={20} />
          </div>

          <h2 className="mt-4 text-3xl font-bold">12</h2>
          <p className="mt-2 text-xs text-gray-500">
            GitHub repositories
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#11141C] p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-400">
              Analyzed Repositories
            </p>
            <BrainCircuit className="text-purple-400" size={20} />
          </div>

          <h2 className="mt-4 text-3xl font-bold">8</h2>
          <p className="mt-2 text-xs text-gray-500">
            AI analysis completed
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#11141C] p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-400">
              AI Conversations
            </p>
            <MessageSquare className="text-green-400" size={20} />
          </div>

          <h2 className="mt-4 text-3xl font-bold">24</h2>
          <p className="mt-2 text-xs text-gray-500">
            Total conversations
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#11141C] p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-400">
              Active Projects
            </p>
            <GitBranch className="text-orange-400" size={20} />
          </div>

          <h2 className="mt-4 text-3xl font-bold">5</h2>
          <p className="mt-2 text-xs text-gray-500">
            Currently exploring
          </p>
        </div>

      </div>

     
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">
            Recent Repositories
          </h2>

          <button className="flex items-center gap-1 text-sm text-blue-400 hover:text-blue-300">
            View all
            <ArrowUpRight size={16} />
          </button>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#11141C]">

          <div className="flex items-center justify-between border-b border-white/10 p-5">
            <div>
              <h3 className="font-medium">devnix-frontend</h3>
              <p className="mt-1 text-xs text-gray-500">
                React · TypeScript · Tailwind
              </p>
            </div>

            <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs text-green-400">
              Analyzed
            </span>
          </div>

          <div className="flex items-center justify-between border-b border-white/10 p-5">
            <div>
              <h3 className="font-medium">scriblo</h3>
              <p className="mt-1 text-xs text-gray-500">
                MongoDB · Express · React · Node
              </p>
            </div>

            <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs text-green-400">
              Analyzed
            </span>
          </div>

          <div className="flex items-center justify-between p-5">
            <div>
              <h3 className="font-medium">portfolio</h3>
              <p className="mt-1 text-xs text-gray-500">
                Next.js · TypeScript
              </p>
            </div>

            <span className="rounded-full bg-yellow-500/10 px-3 py-1 text-xs text-yellow-400">
              Pending
            </span>
          </div>

        </div>
      </section>

    </div>
  )
}
