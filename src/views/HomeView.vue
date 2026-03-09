<template>
  <section class="min-h-screen bg-[url('/hero.jpg')] bg-cover bg-center bg-no-repeat">
    <div
      class="grid min-h-screen place-items-center bg-gradient-to-b from-[rgba(10,11,7,0.45)] to-[rgba(10,11,7,0.72)] px-4 py-8"
    >
      <div class="flex flex-col items-center gap-4 text-center text-white">
        <img class="h-auto w-[130px] max-w-[34vw]" src="/logo.png" alt="De molen logo" />
        <h1 class="m-0 text-[clamp(2.25rem,7vw,4.75rem)] font-bold uppercase leading-[1.05] tracking-[0.04em]">
          De molen
        </h1>
        <a
          class="inline-flex min-h-11 items-center justify-center rounded-full border border-white/60 bg-white/15 px-6 py-3 font-semibold text-white no-underline backdrop-blur-[3px] transition duration-200 hover:-translate-y-px hover:bg-white/30"
          href="https://demolen-genk.be/wp-content/uploads/2021/07/Groepstadscafe_DeMolen_Menukaart_2025_V2.pdf"
          target="_blank"
          rel="noopener noreferrer"
        >
          View Menu
        </a>
      </div>
    </div>
  </section>
</template>
