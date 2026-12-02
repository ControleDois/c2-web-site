import type { Metadata } from "next";
import { Download, MessageCircle, MousePointerClick, ShieldCheck, KeyRound, Smartphone } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui";
import {
  REMOTE_HELPER_ANDROID_DOWNLOAD_URL,
  REMOTE_HELPER_ARM_DOWNLOAD_URL,
  REMOTE_HELPER_DOWNLOAD_URL,
  whatsappLink,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Suporte remoto",
  description:
    "Baixe o C2 Remote Helper (Windows ou Android) para o suporte do Controle Dois acessar o seu computador ou celular e ajudar na hora.",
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

// No Brasil o Google Play Protect bloqueia, sem opção de continuar, apps baixados pelo navegador que
// pedem acessibilidade (o que permite ao suporte mexer na tela). Desligar a verificação só durante a
// instalação é o caminho; depois ela volta a ser ligada.
const ANDROID_STEPS = [
  "Baixe o arquivo c2-remote-helper.apk pelo botão \"Baixar para Android\" (cerca de 80 MB).",
  "Se aparecer \"App bloqueado para proteger seu dispositivo\": abra a Play Store, toque na sua foto, entre em Play Protect, toque na engrenagem e desligue \"Verificar apps com o Play Protect\".",
  "Abra o arquivo baixado (nas notificações ou na pasta Downloads) e toque em Instalar. Se o celular pedir, permita instalar apps desta origem.",
  "Depois de instalado, volte ao Play Protect e ligue a verificação de novo.",
  "Abra o C2RemoteHelper, toque em Compartilhar tela e passe o ID e a senha para o suporte. Para o suporte poder tocar na tela, ative o C2RemoteHelper em Configurações › Acessibilidade.",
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
            <a
              href={REMOTE_HELPER_ANDROID_DOWNLOAD_URL}
              className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-white px-7 py-4 text-[16px] font-bold text-brand-700 ring-1 ring-brand-500/30 transition hover:bg-brand-100"
            >
              <Smartphone size={20} />
              Baixar para Android
            </a>
            <p className="text-center text-[12.5px] text-ink-soft">
              Windows 10 ou 11 · cerca de 25 MB ·{" "}
              <a href={REMOTE_HELPER_ARM_DOWNLOAD_URL} className="underline hover:text-brand-700">
                versão ARM
              </a>
              {" · "}
              <a href="#android" className="underline hover:text-brand-700">
                como instalar no Android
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

        <div id="android" className="mt-10 scroll-mt-24 rounded-2xl border border-line bg-white p-7">
          <div className="flex items-start gap-3">
            <span className="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-brand-100 text-brand-700">
              <Smartphone size={24} />
            </span>
            <div>
              <h2 className="text-[18px] font-bold text-ink">Instalar no celular Android</h2>
              <p className="mt-1 text-[14.5px] leading-relaxed text-ink-soft">
                O app não está na Play Store, e o Google bloqueia por padrão apps de acesso remoto baixados pela internet.
                Siga estes passos (leva um minuto):
              </p>
            </div>
          </div>
          <ol className="mt-5 flex list-decimal flex-col gap-2.5 pl-6 text-[14.5px] leading-relaxed text-ink-soft">
            {ANDROID_STEPS.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <a
            href={REMOTE_HELPER_ANDROID_DOWNLOAD_URL}
            className="mt-6 inline-flex items-center justify-center gap-2.5 rounded-xl bg-brand-500 px-6 py-3 text-[15px] font-bold text-white transition hover:bg-brand-700"
          >
            <Download size={18} />
            Baixar para Android
          </a>
        </div>
      </Section>
    </>
  );
}
