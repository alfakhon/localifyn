
import React from 'react'
import ReactDOM from 'react-dom/client'

function App() {
  return (
    <div className="min-h-screen p-6">
      <header className="mb-10">
        <h1 className="text-4xl font-bold text-slate-800">Localify AI</h1>
        <p className="text-slate-600 mt-2 max-w-xl">
          AI asosida ishlaydigan lokal marketplace: mahsulotlarni joylash,
          avtomatik tavsif yaratish, rasmni optimallashtirish va xaridorga
          AI-rekomendatsiya berish.
        </p>
      </header>

      <section className="grid md:grid-cols-3 gap-6">
        <Feature
          title="AI Dynamic Search"
          text="Xaridor qidirayotgan narsani AI kontekstual tushunadi va eng yaqin sotuvchilardan real-time natija beradi."
        />
        <Feature
          title="Auto Description Generator"
          text="Sotuvchi rasm yuklaydi — AI avtomatik tarzda ideal mahsulot tavsifi yaratadi."
        />
        <Feature
          title="Smart Pricing Engine"
          text="AI bozordagi narxlar, talab, mavsumiylik va raqobatchilarni tahlil qilib optimal narx taklif qiladi."
        />
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold text-slate-800 mb-4">
          AI Operatsion Ekotizim
        </h2>
        <ul className="list-disc ml-6 text-slate-700 space-y-2">
          <li>AI Fraud Detection — soxta e’lonlarni real-time aniqlash</li>
          <li>AI Seller Rating — xaridorlarning xatti-harakatiga asoslangan reyting</li>
          <li>AI Logistics Assist — buyurtma qayerda, yetkazish qachon keladi</li>
          <li>AI Support Chat — sotuvchi va xaridorga yordam beruvchi assisent</li>
        </ul>
      </section>

      <footer className="mt-20 text-center text-slate-500 text-sm">
        © 2025 Localify AI
      </footer>
    </div>
  );
}

function Feature({ title, text }) {
  return (
    <div className="p-6 bg-white rounded-2xl shadow">
      <h3 className="font-semibold text-lg text-slate-800">{title}</h3>
      <p className="text-slate-600 mt-2">{text}</p>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />)
