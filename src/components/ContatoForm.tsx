'use client'

import { useState, type FormEvent } from 'react'

// Cole aqui o link do seu formulário gerado no Formspree
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mvkrrrgp'

export function ContatoForm() {
  const [status, setStatus] = useState<'idle' | 'enviando' | 'sucesso' | 'erro'>('idle')

  async function aoEnviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('enviando')

    const form = e.currentTarget
    const dados = new FormData(form)

    try {
      const resposta = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: dados,
        headers: { Accept: 'application/json' },
      })

      if (resposta.ok) {
        setStatus('sucesso')
        form.reset()
      } else {
        setStatus('erro')
      }
    } catch {
      setStatus('erro')
    }
  }

  if (status === 'sucesso') {
    return (
      <div className="border border-neutral-300 bg-[#F1F0EC] p-8 text-center">
        <p className="font-serif text-xl font-medium text-[#141414]">
          Mensagem enviada!
        </p>
        <p className="mt-2 text-sm text-neutral-600">
          Obrigado pelo contato. Responderei o mais breve possível.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-6 border border-[#141414] px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-[#141414] transition-colors hover:bg-[#141414] hover:text-[#FAFAFA] cursor-pointer"
        >
          Enviar outra mensagem
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={aoEnviar} className="space-y-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-xs uppercase tracking-[0.16em] text-neutral-500">
            Nome
          </label>
          <input
            type="text"
            name="nome"
            required
            className="w-full border border-neutral-300 bg-transparent px-4 py-3 text-sm text-[#141414] outline-none transition-colors focus:border-[#141414]"
          />
        </div>

        <div>
          <label className="mb-2 block text-xs uppercase tracking-[0.16em] text-neutral-500">
            E-mail
          </label>
          <input
            type="email"
            name="email"
            required
            className="w-full border border-neutral-300 bg-transparent px-4 py-3 text-sm text-[#141414] outline-none transition-colors focus:border-[#141414]"
          />
        </div>
      </div>

      <div>
        <label className="mb-2 block text-xs uppercase tracking-[0.16em] text-neutral-500">
          Assunto
        </label>
        <input
          type="text"
          name="assunto"
          required
          className="w-full border border-neutral-300 bg-transparent px-4 py-3 text-sm text-[#141414] outline-none transition-colors focus:border-[#141414]"
        />
      </div>

      <div>
        <label className="mb-2 block text-xs uppercase tracking-[0.16em] text-neutral-500">
          Mensagem
        </label>
        <textarea
          name="mensagem"
          rows={5}
          required
          className="w-full border border-neutral-300 bg-transparent px-4 py-3 text-sm text-[#141414] outline-none transition-colors focus:border-[#141414]"
        />
      </div>

      {status === 'erro' && (
        <p className="text-xs text-red-600">
          Não foi possível enviar a mensagem. Tente novamente ou envie direto pelo e-mail acima.
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'enviando'}
        className="border border-[#141414] bg-[#141414] px-8 py-3.5 text-xs uppercase tracking-[0.2em] text-[#FAFAFA] transition-colors hover:bg-transparent hover:text-[#141414] disabled:opacity-50 cursor-pointer"
      >
        {status === 'enviando' ? 'Enviando...' : 'Enviar mensagem'}
      </button>
    </form>
  )
}