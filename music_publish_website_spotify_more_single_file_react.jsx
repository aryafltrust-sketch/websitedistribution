import React, { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Check, CloudUpload, Headphones, Library, Music2, ShieldHalf, Sparkles, Wand2, Wallet, Globe2, Mail, Phone, Disc3 } from "lucide-react";

// ---------- Helper utils ----------
const randomCode = (len = 12) => Array.from({ length: len }, () => "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"[Math.floor(Math.random()*36)]).join("");
const currency = (n) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);

// ---------- Small components ----------
const Section = ({ id, eyebrow, title, subtitle, children }) => (
  <section id={id} className="relative py-20 lg:py-28">
    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/10 pointer-events-none" />
    <div className="container mx-auto max-w-6xl px-6">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
        {eyebrow && <p className="text-sm tracking-widest text-sky-400 uppercase mb-2">{eyebrow}</p>}
        {title && <h2 className="text-3xl md:text-5xl font-semibold tracking-tight">{title}</h2>}
        {subtitle && <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">{subtitle}</p>}
      </motion.div>
      {children}
    </div>
  </section>
);

const Feature = ({ icon: Icon, title, desc }) => (
  <Card className="bg-card/60 backdrop-blur border-border/60">
    <CardHeader>
      <div className="h-12 w-12 rounded-2xl grid place-items-center bg-primary/10 mb-3"><Icon className="h-6 w-6" /></div>
      <CardTitle className="text-lg">{title}</CardTitle>
      <CardDescription>{desc}</CardDescription>
    </CardHeader>
  </Card>
);

// ---------- Main App ----------
export default function MusicPublishSite(){
  const [isrc, setIsrc] = useState("");
  const [upc, setUpc] = useState("");
  const [upload, setUpload] = useState(0);
  const [cover, setCover] = useState(null);
  const coverRef = useRef(null);

  const doFakeUpload = () => {
    setUpload(0);
    const id = setInterval(() => {
      setUpload(v => {
        const nv = Math.min(100, v + Math.random()*14 + 6);
        if(nv >= 100) clearInterval(id);
        return nv;
      });
    }, 350);
  };

  const distroList = [
    { name: "Spotify", icon: Headphones },
    { name: "Apple Music", icon: Music2 },
    { name: "YouTube Content ID", icon: Library },
    { name: "TikTok & Resso", icon: Sparkles },
    { name: "Instagram/Facebook", icon: Globe2 },
    { name: "Deezer & Others", icon: Disc3 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900 text-slate-100 selection:bg-sky-500/30">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-white/5 bg-slate-950/70 backdrop-blur">
        <div className="container max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-sky-400 to-violet-500 grid place-items-center shadow"><Music2 className="h-4 w-4"/></div>
            <span className="font-semibold tracking-wide">Aryafltrust Production</span>
            <Badge className="ml-3" variant="secondary">Beta</Badge>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#features" className="hover:text-sky-300">Features</a>
            <a href="#how" className="hover:text-sky-300">How it Works</a>
            <a href="#pricing" className="hover:text-sky-300">Pricing</a>
            <a href="#faq" className="hover:text-sky-300">FAQ</a>
            <a href="#publish" className="hover:text-sky-300">Publish</a>
            <a href="#contact" className="hover:text-sky-300">Contact</a>
          </nav>
          <div className="flex items-center gap-3">
            <Button asChild size="sm" className="rounded-2xl">
              <a href="#publish">Start Publishing</a>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-30" style={{ backgroundImage: "radial-gradient(1200px 400px at 50% 0%, rgba(56,189,248,.15), transparent 60%)"}} />
        <div className="container max-w-6xl mx-auto px-6 py-24 md:py-28 text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="text-4xl md:text-6xl font-semibold tracking-tight leading-tight">
            Publish your music to <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-violet-400">Spotify, Apple Music, TikTok</span> and more
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .2, duration: .7 }} className="mt-5 text-lg text-slate-300 max-w-2xl mx-auto">
            Keep 100% ownership. We deliver in 48h*, provide ISRC/UPC, splits, and YouTube Content ID. Built for indie artists and labels.
          </motion.p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <Button size="lg" className="rounded-2xl" asChild>
              <a href="#publish"><CloudUpload className="h-4 w-4 mr-2"/>Publish Now</a>
            </Button>
            <Button size="lg" variant="outline" className="rounded-2xl border-white/10" asChild>
              <a href="#pricing"><Wallet className="h-4 w-4 mr-2"/>See Pricing</a>
            </Button>
          </div>
          <p className="mt-6 text-xs text-slate-400">*Estimate. Delivery times depend on store review queues.</p>
        </div>
      </section>

      {/* Logos / Stores */}
      <Section id="stores" eyebrow="Stores" subtitle="We distribute to 100+ platforms worldwide.">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {distroList.map(({ name, icon: Icon }) => (
            <div key={name} className="h-20 rounded-2xl border border-white/10 bg-white/5 backdrop-blur flex items-center justify-center gap-2">
              <Icon className="h-5 w-5" />
              <span className="text-sm">{name}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Features */}
      <Section id="features" eyebrow="Why Us" title="Everything you need to release like a pro" subtitle="From codes to royalties—handled in one place.">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Feature icon={ShieldHalf} title="You own 100%" desc="Master rights stay with you. We never take ownership of your music."/>
          <Feature icon={Wand2} title="ISRC & UPC" desc="Generate release codes instantly for every track and album."/>
          <Feature icon={CloudUpload} title="Fast delivery" desc="We deliver metadata and audio to stores within hours."/>
          <Feature icon={Sparkles} title="Royalty splits" desc="Auto-split payouts to collaborators each month."/>
          <Feature icon={Library} title="Content ID" desc="Protect your music on YouTube and monetize UGC."/>
          <Feature icon={Wallet} title="Monthly payouts" desc="Get paid via bank transfer or PayPal once you hit your threshold."/>
        </div>
      </Section>

      {/* How it works */}
      <Section id="how" eyebrow="How it works" title="Upload. Approve. We deliver." subtitle="Release in three simple steps.">
        <div className="grid md:grid-cols-3 gap-6">
          {[{t: "Create release", d:"Enter artist name, title, and release date."}, {t:"Upload audio & cover", d:"We support WAV/FLAC, 16–24 bit. 3000×3000 JPG/PNG."}, {t:"We deliver & collect", d:"Sent to all stores. Royalties tracked and paid monthly."}].map((s, i) => (
            <Card key={i} className="bg-card/50 border-border/60">
              <CardHeader>
                <Badge variant="secondary" className="w-fit">Step {i+1}</Badge>
                <CardTitle className="mt-2">{s.t}</CardTitle>
                <CardDescription>{s.d}</CardDescription>
              </CardHeader>
              <CardFooter>
                <div className="flex items-center gap-2 text-sky-300"><Check className="h-4 w-4"/>No spreadsheets needed</div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </Section>

      {/* Pricing */}
      <Section id="pricing" eyebrow="Pricing" title="Simple plans for artists & labels" subtitle="Unlimited releases. No hidden fees.">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[{name:"Starter", price:19, perks:["1 release", "ISRC/UPC included", "90% royalties", "Basic support"]}, {name:"Artist", price:39, perks:["Unlimited singles", "YouTube CID", "95% royalties", "Priority support"]}, {name:"Label", price:99, perks:["Unlimited releases", "Royalty splits", "100% royalties", "Team accounts"]}].map((p, idx) => (
            <Card key={idx} className={`bg-card/60 border ${idx===1?"border-sky-400/50 shadow-[0_0_0_2px_rgba(56,189,248,.25)]":"border-border/60"}`}>
              <CardHeader>
                <CardTitle className="flex items-baseline justify-between">
                  <span>{p.name}</span>
                  <span className="text-3xl font-semibold">{currency(p.price)}<span className="text-sm text-slate-400">/release</span></span>
                </CardTitle>
                <CardDescription>Best for {p.name === "Starter"?"first releases": p.name === "Artist"? "growing artists":"boutique labels"}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  {p.perks.map((perk) => (
                    <li key={perk} className="flex items-center gap-2"><Check className="h-4 w-4 text-sky-300"/>{perk}</li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full rounded-2xl" asChild>
                  <a href="#publish">Choose {p.name}</a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </Section>

      {/* Publish form */}
      <Section id="publish" eyebrow="Release Builder" title="Publish your music" subtitle="Fill in details below. This demo shows the flow — connect your real payment and store accounts in production.">
        <Tabs defaultValue="single" className="w-full">
          <TabsList className="grid grid-cols-3 max-w-xl mx-auto">
            <TabsTrigger value="single">Single</TabsTrigger>
            <TabsTrigger value="ep">EP</TabsTrigger>
            <TabsTrigger value="album">Album</TabsTrigger>
          </TabsList>
          <TabsContent value="single" className="mt-8">
            <Card className="bg-card/60 border-border/60">
              <CardHeader>
                <CardTitle>Single details</CardTitle>
                <CardDescription>Provide accurate metadata to avoid store rejections.</CardDescription>
              </CardHeader>
              <CardContent className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <Input placeholder="Artist / Band name" />
                  <Input placeholder="Track title" />
                  <Input placeholder="Primary genre (e.g., Phonk, Jumpstyle, Breakcore)" />
                  <Input type="date" placeholder="Release date" />
                  <div className="flex gap-2">
                    <Input placeholder="ISRC" value={isrc} onChange={e=>setIsrc(e.target.value)} />
                    <Button variant="outline" onClick={()=>setIsrc(`ISRC-${randomCode(10)}`)}>Generate</Button>
                  </div>
                  <div className="flex gap-2">
                    <Input placeholder="UPC" value={upc} onChange={e=>setUpc(e.target.value)} />
                    <Button variant="outline" onClick={()=>setUpc(`UPC-${randomCode(12)}`)}>Generate</Button>
                  </div>
                  <Textarea placeholder="Writer(s), producer(s), lyric credits" />
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm mb-2 block">Audio (WAV/FLAC)</label>
                    <div className="border border-dashed border-white/20 rounded-2xl p-6 text-center">
                      <CloudUpload className="mx-auto mb-2"/>
                      <p className="text-sm text-slate-300">Drag & drop file here</p>
                      <div className="mt-3"><Button onClick={doFakeUpload} variant="secondary">Simulate Upload</Button></div>
                      <div className="mt-4">
                        <Progress value={upload} />
                        <p className="text-xs mt-1 text-slate-400">{upload.toFixed(0)}% uploaded</p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm mb-2 block">Cover Art (3000×3000 JPG/PNG)</label>
                    <div className="flex items-center gap-4">
                      <div className="h-24 w-24 rounded-xl bg-white/5 border border-white/10 overflow-hidden grid place-items-center">
                        {cover ? <img alt="cover" src={cover} className="h-full w-full object-cover"/> : <Sparkles className="opacity-70"/>}
                      </div>
                      <div className="space-y-2">
                        <Input type="file" accept="image/*" ref={coverRef} onChange={(e)=>{
                          const f = e.target.files?.[0];
                          if(!f) return;
                          const reader = new FileReader();
                          reader.onload = (ev)=> setCover(ev.target?.result);
                          reader.readAsDataURL(f);
                        }} />
                        <p className="text-xs text-slate-400">No text on borders. Avoid explicit imagery.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex flex-col items-start gap-3
