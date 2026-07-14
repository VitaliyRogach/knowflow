"use client";

import { useRouter } from "next/navigation";
import { formatDate } from "@/lib/utils";
import type { Chatbot, Document } from "@/lib/types";
import { DocumentUpload, EmbedCode } from "@/components/dashboard/bot-tools";

interface BotDetailClientProps {
  bot: Chatbot;
  documents: Document[];
  canUpload: boolean;
  canEmbed: boolean;
  showBranding: boolean;
}

export function BotDetailClient({
  bot,
  documents: initialDocs,
  canUpload,
  canEmbed,
  showBranding,
}: BotDetailClientProps) {
  const router = useRouter();

  function handleUploaded() {
    router.refresh();
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-6">
        <DocumentUpload
          chatbotId={bot.id}
          onUploaded={handleUploaded}
          canUpload={canUpload}
        />

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="font-semibold text-slate-900">
            Documents ({initialDocs.length})
          </h3>
          {initialDocs.length === 0 ? (
            <p className="mt-4 text-sm text-slate-500">
              No documents yet. Upload your first doc above.
            </p>
          ) : (
            <ul className="mt-4 space-y-2">
              {initialDocs.map((doc) => (
                <li
                  key={doc.id}
                  className="flex items-center justify-between rounded-lg bg-slate-50 px-4 py-3 text-sm"
                >
                  <div>
                    <p className="font-medium text-slate-900">{doc.filename}</p>
                    <p className="text-xs text-slate-500">
                      {doc.chunk_count} chunks · {formatDate(doc.created_at)}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                      doc.status === "ready"
                        ? "bg-green-100 text-green-700"
                        : doc.status === "error"
                          ? "bg-red-100 text-red-700"
                          : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {doc.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="space-y-6">
        <EmbedCode
          publicId={bot.public_id}
          accentColor={bot.accent_color}
          canEmbed={canEmbed}
        />

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="font-semibold text-slate-900">Bot settings</h3>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-slate-500">Public ID</dt>
              <dd className="font-mono text-xs text-slate-700">{bot.public_id}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">Welcome message</dt>
              <dd className="max-w-[60%] text-right text-slate-700">
                {bot.welcome_message}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">Branding</dt>
              <dd className="text-slate-700">
                {showBranding ? "KnowFlow badge shown" : "Custom (no badge)"}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
