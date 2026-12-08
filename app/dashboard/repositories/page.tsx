
import {
  Search,
  FolderGit2,
  Sparkles,
  MoreHorizontal,
} from "lucide-react";

export default function RepositoriesPage() {
  return (
    <div className="space-y-8 pt-10">

     
      <div>
        <h1 className="text-2xl font-bold text-white">
          My Repositories
        </h1>

        <p className="mt-2 text-sm text-gray-400">
          Manage and analyze your GitHub repositories.
        </p>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div className="relative w-full sm:max-w-md">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
            size={18}
          />

          <input
            type="text"
            placeholder="Search repositories..."
            className="w-full rounded-lg border border-white/10 bg-[#11141C] py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-blue-500"
          />
        </div>

        <button className="rounded-lg bg-blue-600 px-4 py-3 text-sm font-medium text-white hover:bg-blue-500">
          Import from GitHub
        </button>

      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">

        <div className="rounded-xl border border-white/10 bg-[#11141C] p-5">

          <div className="flex items-center justify-between">
            <FolderGit2 className="text-blue-400" size={22} />
            <MoreHorizontal className="text-gray-500" size={20} />
          </div>

          <h2 className="mt-5 text-lg font-semibold text-white">
            devnix-frontend
          </h2>

          <p className="mt-2 text-sm text-gray-400">
            AI-powered GitHub repository intelligence platform.
          </p>

          <div className="mt-5 flex items-center justify-between">
            <span className="text-xs text-blue-400">
              TypeScript
            </span>

            <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs text-green-400">
              Analyzed
            </span>
          </div>

          <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 py-2.5 text-sm text-white hover:bg-white/5">
            <Sparkles size={16} />
            View Analysis
          </button>

        </div>

        <div className="rounded-xl border border-white/10 bg-[#11141C] p-5">

          <div className="flex items-center justify-between">
            <FolderGit2 className="text-blue-400" size={22} />
            <MoreHorizontal className="text-gray-500" size={20} />
          </div>

          <h2 className="mt-5 text-lg font-semibold text-white">
            scriblo
          </h2>

          <p className="mt-2 text-sm text-gray-400">
            Full-stack blogging platform built with MERN.
          </p>

          <div className="mt-5 flex items-center justify-between">
            <span className="text-xs text-green-400">
              JavaScript
            </span>

            <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs text-green-400">
              Analyzed
            </span>
          </div>

          <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 py-2.5 text-sm text-white hover:bg-white/5">
            <Sparkles size={16} />
            View Analysis
          </button>

        </div>

      
        <div className="rounded-xl border border-white/10 bg-[#11141C] p-5">

          <div className="flex items-center justify-between">
            <FolderGit2 className="text-blue-400" size={22} />
            <MoreHorizontal className="text-gray-500" size={20} />
          </div>

          <h2 className="mt-5 text-lg font-semibold text-white">
            portfolio
          </h2>

          <p className="mt-2 text-sm text-gray-400">
            Personal developer portfolio and projects.
          </p>

          <div className="mt-5 flex items-center justify-between">
            <span className="text-xs text-blue-400">
              TypeScript
            </span>

            <span className="rounded-full bg-yellow-500/10 px-3 py-1 text-xs text-yellow-400">
              Pending
            </span>
          </div>

          <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 py-2.5 text-sm text-white hover:bg-blue-500">
            <Sparkles size={16} />
            Analyze Repository
          </button>

        </div>

      </div>

    </div>
  );
}
