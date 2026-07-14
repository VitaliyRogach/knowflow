"use client";

import { useState } from "react";
import { Check, Copy, Loader2, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DocumentUploadProps {
  chatbotId: string;
  onUploaded: () => void;
  canUpload: boolean;
}

export function DocumentUpload({
  chatbotId,
  onUploaded,
  canUpload,
}: DocumentUploadProps) {
  const [mode, setMode] = useState<"file" | "paste">("file");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleUpload(file?: File) {
    if (!canUpload) {
      setError("Document limit reached. Upgrade your plan.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    const formData = new FormData();
    formData.append("chatbotId", chatbotId);

    if (file) {
      formData.append("file", file);
    } else {
      formData.append("content", content);
    }

    const res = await fetch("/api/documents/upload", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error ?? "Upload failed");
      return;
    }

    setSuccess(`Uploaded successfully — ${data.chunksCreated} chunks indexed`);
    setContent("");
    onUploaded();
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) handleUpload(file);
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
      <h3 className="font-semibold text-slate-900">Upload knowledge</h3>
      <p className="mt-1 text-sm text-slate-600">
        Add FAQs, policies, or help docs (.txt, .md, .csv, .json)
      </p>

      <div className="mt-4 flex gap-2">
        <button
          onClick={() => setMode("file")}
          className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
            mode === "file"
              ? "bg-indigo-50 text-indigo-700"
              : "text-slate-600 hover:bg-slate-50"
          }`}
        >
          Upload file
        </button>
        <button
          onClick={() => setMode("paste")}
          className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
            mode === "paste"
              ? "bg-indigo-50 text-indigo-700"
              : "text-slate-600 hover:bg-slate-50"
          }`}
        >
          Paste text
        </button>
      </div>

      {mode === "file" ? (
        <label className="mt-4 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 py-10 transition hover:border-indigo-300 hover:bg-indigo-50/30">
          {loading ? (
            <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
          ) : (
            <>
              <Upload className="h-8 w-8 text-slate-400" />
              <span className="mt-2 text-sm font-medium text-slate-700">
                Drop a file or click to browse
              </span>
              <span className="mt-1 text-xs text-slate-500">
                TXT, MD, CSV, JSON up to 5MB
              </span>
            </>
          )}
          <input
            type="file"
            accept=".txt,.md,.csv,.json,text/plain,text/markdown"
            onChange={handleFileChange}
            className="hidden"
            disabled={loading || !canUpload}
          />
        </label>
      ) : (
        <div className="mt-4 space-y-3">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={8}
            placeholder="Paste your FAQ, policy text, or knowledge base content here..."
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-300 focus:ring-2 focus:ring-indigo-100"
            disabled={!canUpload}
          />
          <Button
            onClick={() => handleUpload()}
            disabled={loading || !content.trim() || !canUpload}
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Processing...
              </>
            ) : (
              "Upload content"
            )}
          </Button>
        </div>
      )}

      {error && (
        <p className="mt-3 rounded-lg bg-red-50 px-4 py-2 text-sm text-red-600">
          {error}
        </p>
      )}
      {success && (
        <p className="mt-3 rounded-lg bg-green-50 px-4 py-2 text-sm text-green-700">
          {success}
        </p>
      )}
    </div>
  );
}

interface EmbedCodeProps {
  publicId: string;
  accentColor: string;
  canEmbed: boolean;
}

export function EmbedCode({ publicId, accentColor, canEmbed }: EmbedCodeProps) {
  const [copied, setCopied] = useState(false);
  const appUrl =
    typeof window !== "undefined"
      ? window.location.origin
      : process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

  const scriptCode = `<script src="${appUrl}/api/widget?bot=${publicId}&color=${encodeURIComponent(accentColor)}" async></script>`;

  const iframeCode = `<iframe src="${appUrl}/embed/${publicId}" width="400" height="600" frameborder="0" style="border-radius:16px;border:1px solid #e2e8f0"></iframe>`;

  async function copy(text: string) {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  if (!canEmbed) {
    return (
      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6">
        <h3 className="font-semibold text-amber-900">Embed widget — Pro plan</h3>
        <p className="mt-2 text-sm text-amber-800">
          Upgrade to Pro to embed this chatbot on your website with a
          one-line script.
        </p>
        <Button href="/dashboard/billing" className="mt-4" size="sm">
          Upgrade to Pro
        </Button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
      <h3 className="font-semibold text-slate-900">Embed on your website</h3>
      <p className="mt-1 text-sm text-slate-600">
        Add this script before the closing &lt;/body&gt; tag
      </p>

      <div className="mt-4">
        <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
          Floating widget (recommended)
        </p>
        <div className="relative mt-2">
          <pre className="overflow-x-auto rounded-xl bg-slate-900 p-4 text-xs text-slate-300">
            {scriptCode}
          </pre>
          <button
            onClick={() => copy(scriptCode)}
            className="absolute right-2 top-2 rounded-lg bg-slate-700 p-2 text-white hover:bg-slate-600"
          >
            {copied ? (
              <Check className="h-4 w-4" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      <div className="mt-4">
        <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
          Inline iframe
        </p>
        <div className="relative mt-2">
          <pre className="overflow-x-auto rounded-xl bg-slate-900 p-4 text-xs text-slate-300">
            {iframeCode}
          </pre>
          <button
            onClick={() => copy(iframeCode)}
            className="absolute right-2 top-2 rounded-lg bg-slate-700 p-2 text-white hover:bg-slate-600"
          >
            <Copy className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
