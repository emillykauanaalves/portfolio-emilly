import { Suspense } from 'react'
import { client } from '@/sanity/lib/client'
import { ContatoForm } from '@/components/ContatoForm'

async function ConteudoContato() {
  const config = await client.fetch(`*[_type == "configuracoes"][0]{
    email,
    whatsapp,
    instagram,
    linkedin,
    "curriculoUrl": curriculoPdf.asset->url
  }`)

  return (
    <div className="mx-auto max-w-2xl">
      {/* Links diretos no topo */}
      <section className="mb-14 space-y-8 text-center">
        {(config?.instagram || config?.linkedin || config?.whatsapp) && (
          <div>
            <p className="mb-3 text-[11px] uppercase tracking-[0.22em] text-neutral-400">
              Redes & Mensagem
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-xs uppercase tracking-[0.18em]">
              {config.instagram && (
                <a
                  href={config.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#141414] hover:opacity-50 transition-opacity"
                >
                  Instagram
                </a>
              )}
              {config.whatsapp && (
                <a
                  href={
                    config.whatsapp.startsWith('http')
                      ? config.whatsapp
                      : `https://wa.me/${config.whatsapp.replace(/\D/g, '')}`
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#141414] hover:opacity-50 transition-opacity"
                >
                  WhatsApp
                </a>
              )}
              {config.linkedin && (
                <a
                  href={config.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#141414] hover:opacity-50 transition-opacity"
                >
                  LinkedIn
                </a>
              )}
            </div>
          </div>
        )}

        {config?.email && (
          <div>
            <p className="mb-2 text-[11px] uppercase tracking-[0.22em] text-neutral-400">
              E-mail
            </p>
            <a
              href={`mailto:${config.email}`}
              className="text-sm tracking-[0.12em] uppercase text-[#141414] hover:opacity-50 transition-opacity"
            >
              {config.email}
            </a>
          </div>
        )}

        {config?.curriculoUrl && (
          <div className="pt-2">
            <a
              href={config.curriculoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block border border-[#141414] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.2em] text-[#141414] transition-colors duration-300 hover:bg-[#141414] hover:text-[#FAFAFA]"
            >
              Currículo (PDF) ↗
            </a>
          </div>
        )}
      </section>

      {/* Formulário conectado ao Formspree */}
      <section className="border-t border-neutral-200 pt-12">
        <ContatoForm />
      </section>
    </div>
  )
}

export default function ContatoPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-10 sm:py-16">
      <header className="mb-12 text-center">
        <h1 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#141414]">
          Contato
        </h1>
      </header>

      <Suspense
        fallback={
          <p className="text-xs uppercase tracking-widest text-neutral-400 text-center">
            Carregando...
          </p>
        }
      >
        <ConteudoContato />
      </Suspense>
    </main>
  )
}