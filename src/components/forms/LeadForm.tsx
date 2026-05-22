"use client";

import { useState } from "react";

import { supabase } from "../../lib/supabase";

interface Props {
  auditResult: any;
}

export default function LeadForm({
  auditResult,
}: Props) {

  const [email, setEmail] =
    useState("");

  const [company, setCompany] =
    useState("");

  const [saved, setSaved] =
    useState(false);

  const [shareUrl, setShareUrl] =
    useState("");

  const [copied, setCopied] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const saveLead = async () => {

    setLoading(true);

    const { data, error } =
      await supabase
        .from("audits")
        .insert([
          {
            email,
            company,

            monthly_savings:
              auditResult.totalMonthlySavings,

            annual_savings:
              auditResult.totalAnnualSavings,

            audit_data: auditResult,
          },
        ])
        .select()
        .single();

    if (!error) {

      setSaved(true);

      setShareUrl(
        `${window.location.origin}/audit/${data.id}`
      );
    }

    setLoading(false);
  };

  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-8">

      <h3 className="text-2xl font-bold">
        Save Your Audit
      </h3>

      <p className="text-zinc-400 mt-3">
        Get your personalized report by email.
      </p>

      <div className="mt-6 space-y-4">

        <input
          placeholder="Company Name"
          value={company}
          onChange={(e) =>
            setCompany(e.target.value)
          }
          className="w-full bg-zinc-900 p-3 rounded-lg"
        />

        <input
          placeholder="Email Address"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          className="w-full bg-zinc-900 p-3 rounded-lg"
        />

        <button
          onClick={saveLead}
          disabled={loading}
          className="bg-white text-black px-6 py-3 rounded-xl font-semibold disabled:opacity-50"
        >
          {loading
            ? "Saving..."
            : "Save Audit"}
        </button>

        {saved && (
          <p className="text-green-400">
            Audit saved successfully.
          </p>
        )}

        {shareUrl && (
          <div className="mt-4">

            <p className="text-zinc-400 text-sm">
              Public Report URL
            </p>

            <div className="flex gap-2 mt-2">

              <input
                value={shareUrl}
                readOnly
                className="flex-1 bg-zinc-900 p-3 rounded-lg text-sm"
              />

              <button
                onClick={() => {

                  navigator.clipboard.writeText(
                    shareUrl
                  );

                  setCopied(true);

                  setTimeout(() => {
                    setCopied(false);
                  }, 2000);

                }}
                className="bg-white text-black px-4 rounded-lg"
              >
                {copied
                  ? "Copied!"
                  : "Copy"}
              </button>

            </div>

          </div>
        )}

      </div>

    </div>
  );
}