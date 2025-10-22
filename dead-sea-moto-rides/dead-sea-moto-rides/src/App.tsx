
import React from "react";
import { motion } from "framer-motion";
import { Bike, Coffee, Heart, MapPin, Clock, Users, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

// رقم الواتساب
const WHATSAPP_NUMBER = "962795731214"; // بدون +

// مولّد رابط واتساب
const walink = (msg: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

const features = [
  { icon: Coffee, title: "قهوة عربية", desc: "قهوة على كيفك خلال التوقف" },
  { icon: Heart, title: "مستمع جيّد", desc: "مساحة آمنة للفضفضة بدون أحكام" },
  { icon: Users, title: "راكب مرافق", desc: "تركب وراي على المقعد الخلفي (راكب واحد)" },
];

const plans = [
  {
    name: "مشوار البحر الميت (راكب مرافق)",
    price: "25 JD",
    items: [
      "ركوب على المقعد الخلفي معي (راكب واحد)",
      "توقفات منظّمة للقهوة (والأركيلة اختياري وخلال التوقف فقط)",
      "جلسة سريعة لإرشادات السلامة قبل الانطلاق",
      "وقفة صور ولحظات على الغروب",
    ],
    cta: "احجز الجولة",
  },
  {
    name: "Morning Chill Ride",
    price: "15 JD",
    items: [
      "مشوار صباحي خفيف",
      "قهوة + تمر",
      "ملخص سريع لقواعد الركوب كراكب مرافق",
    ],
    cta: "ابدأ يومك",
  },
];

const faqs = [
  {
    q: "لازم يكون عندي رخصة؟",
    a: "لا، لأنك تركب كراكب مرافق وراي. فقط التزم بتعليمات السلامة قبل وأثناء المشوار.",
  },
  {
    q: "العمر المناسب؟",
    a: "المشوار للبالغين. للقُصّر، فقط بموافقة وليّ الأمر ووفق القوانين المحلية.",
  },
  {
    q: "الأمان؟",
    a: "خوذة إلزامية (أوفّر خوذة إضافية)، حذاء مغلق وبنطال طويل. الأركيلة والقهوة خلال التوقف فقط.",
  },
];

export default function App() {
  const [name, setName] = React.useState("");
  const [date, setDate] = React.useState("");
  const [message, setMessage] = React.useState("");

  const handleWhatsApp = () => {
    const text = `مرحبا، اسمي ${name || ""}. حاب أحجز طلعة بتاريخ ${date || "—"}\nتفاصيل إضافية: ${message || "—"}`;
    window.open(walink(text), "_blank");
  };

  React.useEffect(() => {
    // إضافة JSON-LD للـ SEO
    const ld = {
      "@context": "https://schema.org",
      "@type": "TouristTrip",
      name: "مشاوير دراجة نارية إلى البحر الميت",
      description: "مشاوير على الدراجة النارية تشمل قهوة (أثناء التوقف) وأركيلة اختيارية وخبرة مرشد محلي ومستمع جيّد.",
      areaServed: "Amman – Dead Sea",
      offers: plans.map((p) => ({ "@type": "Offer", name: p.name, price: p.price, priceCurrency: "JOD" })),
    };
    const s = document.createElement("script");
    s.type = "application/ld+json";
    s.innerHTML = JSON.stringify(ld);
    document.head.appendChild(s);
    return () => { document.head.removeChild(s); };
  }, []);

  return (
    <div dir="rtl" className="min-h-screen bg-gradient-to-b from-sky-50 via-white to-sky-100 text-gray-800">
      {/* Navbar */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bike className="w-6 h-6" />
            <span className="font-semibold">Dead Sea Moto Rides</span>
          </div>
          <nav className="hidden md:flex gap-6">
            <a href="#about" className="hover:opacity-70">عن المشوار</a>
            <a href="#plans" className="hover:opacity-70">الباقات</a>
            <a href="#safety" className="hover:opacity-70">السلامة</a>
            <a href="#contact" className="hover:opacity-70">احجز الآن</a>
          </nav>
          <Button onClick={handleWhatsApp} className="rounded-2xl">احجز على واتساب</Button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative">
        <div className="absolute inset-0 opacity-25 bg-[url('https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center" />
        <div className="container mx-auto px-4 py-24 md:py-36 relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
              مشاوير على الدراجة النارية للبحر الميت
              <span className="block text-sky-700">قهوة • أركيلة • فضفضة على الطريق</span>
            </h1>
            <p className="mt-4 text-lg md:text-xl text-gray-700">
              بتطلع راكب مرافق وراي—الجو عائلية ومريحة، والسرعة ضمن القوانين وعلى قد راحتك.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button size="lg" onClick={handleWhatsApp} className="rounded-2xl">
                <MessageCircle className="w-4 h-4 ml-1" /> احجز على واتساب
              </Button>
              <a href="#about"><Button variant="outline" size="lg" className="rounded-2xl">تعرف أكثر</Button></a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">ليش هالمشوار؟</h2>
            <p className="text-gray-700 leading-relaxed">
              البحر الميت وجهة مثالية لمشوار فيه منظر ونفسية. المشوار بالدراجة النارية وأنا السائق، وبأهتم بالتفاصيل الصغيرة: القهوة، الوقفات، والسلامة. وإذا حاب تحكي عن اللي ببالك—أنا مستمع جيّد.
            </p>
            <div className="mt-6 grid sm:grid-cols-3 gap-4">
              {features.map((f, i) => (
                <Card key={i} className="rounded-2xl">
                  <CardHeader className="pb-2">
                    <f.icon className="w-6 h-6" />
                    <CardTitle className="text-lg mt-2">{f.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-gray-600">{f.desc}</CardContent>
                </Card>
              ))}
            </div>
            <ul className="mt-6 space-y-2 text-gray-700">
              <li className="flex items-center gap-2"><Clock className="w-4 h-4" /> الوقت المعتاد: بعد العصر أو صباح بدري (حسب السير)</li>
              <li className="flex items-center gap-2"><MapPin className="w-4 h-4" /> نقطة اللقاء: غرب عمّان (تُشارك بعد التأكيد)</li>
            </ul>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}>
            <div className="overflow-hidden rounded-3xl shadow-lg">
              <iframe
                title="Dead Sea Map"
                className="w-full h-[360px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3383.673450879122!2d35.518!3d31.559!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1502b2a939b4d7c7%3A0x3b3a4fefc2a4a876!2sDead%20Sea!5e0!3m2!1sen!2sjo!4v1718888888888"
                allowFullScreen
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Plans */}
      <section id="plans" className="bg-white py-16 border-y">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">الباقات</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {plans.map((p, idx) => (
              <motion.div key={idx} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}>
                <Card className="h-full rounded-3xl">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between text-xl">
                      <span>{p.name}</span>
                      <span className="text-sky-700 font-extrabold">{p.price}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 list-disc pr-5 text-gray-700">
                      {p.items.map((it, i) => (<li key={i}>{it}</li>))}
                    </ul>
                    <div className="mt-6">
                      <Button className="w-full rounded-2xl" onClick={() => window.open(walink(`حاب أحجز: ${p.name}`), "_blank")}>{p.cta}</Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety */}
      <section id="safety" className="bg-sky-50 py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">السلامة والشروط</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="rounded-3xl">
              <CardHeader><CardTitle className="text-lg">متطلبات الركوب (راكب مرافق)</CardTitle></CardHeader>
              <CardContent className="text-gray-700">
                <ul className="list-disc pr-5 space-y-2">
                  <li>خوذة إلزامية — أوفّر خوذة إضافية (خيار مقاس موحّد).</li>
                  <li>حذاء مغلق وبنطال طويل؛ يُفضَّل جاكيت بأكمام طويلة.</li>
                  <li>راكب واحد فقط في كل مشوار، والجلوس باستمرار أثناء الحركة.</li>
                  <li>لا أركيلة/مشروبات ساخنة أثناء الحركة — فقط خلال التوقفات.</li>
                  <li>الالتزام بتعليمات السائق والقوانين المحلية.</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="rounded-3xl">
              <CardHeader><CardTitle className="text-lg">التجهيزات الموصى بها</CardTitle></CardHeader>
              <CardContent className="text-gray-700">
                <ul className="list-disc pr-5 space-y-2">
                  <li>قفازات خفيفة ونظارات شمسية.</li>
                  <li>زجاجة ماء صغيرة وواقٍ شمسي.</li>
                  <li>كاميرا/موبايل للتصوير خلال التوقفات فقط.</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="rounded-3xl">
              <CardHeader><CardTitle className="text-lg">الطقس وسياسة الإلغاء</CardTitle></CardHeader>
              <CardContent className="text-gray-700">
                <ul className="list-disc pr-5 space-y-2">
                  <li>قد نؤجّل أو نبدّل الموعد إذا كان الطقس أو الطريق غير مناسب.</li>
                  <li>أي دفعات تُعاد أو تُرحّل لموعد آخر حسب الاتفاق.</li>
                  <li>المسار والسرعة يحدَّدان بما يضمن الأمان والراحة.</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Booking */}
      <section id="contact" className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">احجز مكانك</h2>
          <Card className="rounded-3xl">
            <CardContent className="p-6 md:p-8">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="md:col-span-1 space-y-2">
                  <label className="text-sm">الاسم الأول</label>
                  <Input placeholder="محمد" value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div className="md:col-span-1 space-y-2">
                  <label className="text-sm">التاريخ المقترح</label>
                  <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
                </div>
                <div className="md:col-span-3 space-y-2">
                  <label className="text-sm">رسالتك / أي ملاحظات</label>
                  <Textarea rows={4} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="بحب أمشي على مهلي، وبفضّل الغروب..." />
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button size="lg" className="rounded-2xl" onClick={handleWhatsApp}>
                  <Phone className="w-4 h-4 ml-1" /> تواصل واتساب
                </Button>
                <a href={`tel:${WHATSAPP_NUMBER}`}>
                  <Button variant="outline" size="lg" className="rounded-2xl">اتصال مباشر</Button>
                </a>
              </div>
            </CardContent>
          </Card>
          <p className="text-xs text-gray-500 mt-3 text-center">* الأسعار تشمل القهوة خلال التوقفات. الأركيلة اختيارية وقد تُضاف عليها تكلفة حسب المكان، وغير مسموحة أثناء الحركة.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-600">© {new Date().getFullYear()} Dead Sea Moto Rides – كل الحقوق محفوظة</p>
          <div className="flex items-center gap-4 text-sm">
            <a href="#about" className="hover:opacity-70">عن المشوار</a>
            <a href="#plans" className="hover:opacity-70">الباقات</a>
            <a href="#safety" className="hover:opacity-70">السلامة</a>
            <a href="#contact" className="hover:opacity-70">احجز الآن</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
