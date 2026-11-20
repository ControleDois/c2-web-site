import type { Metadata } from "next";
import { Download, MessageCircle, MousePointerClick, ShieldCheck, KeyRound } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui";
import { REMOTE_HELPER_ARM_DOWNLOAD_URL, REMOTE_HELPER_DOWNLOAD_URL, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Suporte remoto",
  description: "Baixe o C2 Remote Helper para o suporte do Controle Dois acessar o seu computador e ajudar na hora.",
  alternates: { canonical: "/suporte-remoto" },
};

const STEPS = [
  {
    icon: Download,
    title: "Baixe o programa",
    text: "Clique no botão de download. Ele funciona sem instalar: é só abrir.",
  },
  {
    icon: MousePointerClick,
    title: "Abra o arquivo baixado",
    text: "Se o Windows mostrar \"O Windows protegeu o computador\", clique em \"Mais informações\" e depois em \"Executar assim mesmo\".",
  },
  {
    icon: KeyRound,
    title: "Passe o ID e a senha para o suporte",
    text: "O programa mostra um ID e uma senha. Envie os dois para o nosso atendente e aceite a conexão quando ela aparecer.",
  },
];

export default function SuporteRemotoPage() {
  const whatsapp = whatsappLink("Olá! Preciso de suporte remoto no Controle Dois.");

  return (
    <>
      <Section tone="soft" className="!pb-14">
        <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
          <SectionHeading
            eyebrow="Suporte remoto"
            title="Precisa de ajuda? Deixe a gente acessar o seu computador."
            text="Baixe o C2 Remote Helper, o programa de acesso remoto do Controle Dois. Com ele o nosso suporte vê a sua tela e resolve junto com você, sem precisar ir até o local."
          />
          <div className="flex w-full flex-col items-stretch gap-3 sm:w-auto">
            <a
              href={REMOTE_HELPER_DOWNLOAD_URL}
              className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-brand-500 px-7 py-4 text-[16px] font-bold text-white transition hover:bg-brand-700"
            >
              <Download size={20} />
              Baixar para Windows
            </a>
            <p className="text-center text-[12.5px] text-ink-soft">
              Windows 10 ou 11 · cerca de 25 MB ·{" "}
              <a href={REMOTE_HELPER_ARM_DOWNLOAD_URL} className="underline hover:text-brand-700">
                versão ARM
              </a>
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading title="Como funciona" center />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <div key={step.title} className="rounded-2xl border border-line bg-white p-7">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                <step.icon size={24} />
              </span>
              <p className="mt-5 text-[12.5px] font-bold uppercase tracking-widest text-brand-500">Passo {index + 1}</p>
              <h2 className="mt-1 text-[18px] font-bold text-ink">{step.title}</h2>
              <p className="mt-2 text-[14.5px] leading-relaxed text-ink-soft">{step.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-4 rounded-2xl bg-brand-50 p-7 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <ShieldCheck size={24} className="mt-0.5 flex-none text-brand-700" />
            <p className="text-[14.5px] leading-relaxed text-ink-soft">
              <strong className="text-ink">Você está no controle.</strong> O suporte só entra quando você passa o ID e a senha
              e aceita a conexão. A senha muda a cada vez que o programa abre, e você pode encerrar o acesso quando quiser.
            </p>
          </div>
          {whatsapp && (
            <a
              href={whatsapp}
              className="inline-flex flex-none items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-[14.5px] font-semibold text-brand-700 transition hover:bg-brand-100"
            >
              <MessageCircle size={18} />
              Chamar o suporte
            </a>
          )}
        </div>
      </Section>
    </>
  );
}
