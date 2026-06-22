import { useState } from "react";

const colors = {
  rouge: "#C8102E",
  vert: "#007A33",
  or: "#D4A843",
  nuit: "#0D0D0D",
  ardoise: "#1A1A2E",
  gris: "#F5F5F0",
  blanc: "#FFFFFF",
  texte: "#1C1C1C",
  muted: "#6B6B6B",
  card: "#FFFFFF",
};

const sections = ["Accueil", "Le Projet", "L'Outil", "Potentiel", "Risques", "Rejoindre"];

const stats = [
  { valeur: "30M+", label: "habitants à Madagascar" },
  { valeur: "6M+", label: "utilisateurs internet" },
  { valeur: "0", label: "concurrent structuré local" },
  { valeur: "3-4M", label: "Malgaches sur Facebook" },
];

const features = [
  { icon: "📋", titre: "Annonces illimitées", desc: "Publication en quelques minutes avec photos, prix, description et localisation." },
  { icon: "🔍", titre: "Recherche avancée", desc: "Filtres par catégorie, ville, fourchette de prix et date de publication." },
  { icon: "💬", titre: "Messagerie intégrée", desc: "Contact direct entre acheteur et vendeur sans partager son numéro." },
  { icon: "⭐", titre: "Favoris & alertes", desc: "Sauvegarde d'annonces et notifications pour les nouvelles publications." },
  { icon: "🏆", titre: "Annonces sponsorisées", desc: "Mise en avant payante pour les vendeurs pros et les entreprises." },
  { icon: "👤", titre: "Comptes utilisateurs", desc: "Profil vendeur avec badge vérifié, historique et réputation." },
];

const categories = [
  { emoji: "🏠", nom: "Immobilier" },
  { emoji: "🚗", nom: "Véhicules" },
  { emoji: "💼", nom: "Emploi" },
  { emoji: "🔧", nom: "Services" },
  { emoji: "📱", nom: "Électronique" },
  { emoji: "🌾", nom: "Agriculture" },
  { emoji: "👗", nom: "Mode" },
  { emoji: "🪑", nom: "Maison" },
  { emoji: "📚", nom: "Éducation" },
  { emoji: "🎵", nom: "Loisirs" },
];

const revenus = [
  { source: "Annonces sponsorisées", montant: "2 000 – 10 000 Ar/annonce", quand: "Mois 4" },
  { source: "Abonnement vendeur pro", montant: "5 000 – 15 000 Ar/mois", quand: "Mois 5" },
  { source: "Publicité display", montant: "Variable selon trafic", quand: "Mois 8" },
  { source: "Catégories premium", montant: "1 000 – 5 000 Ar/pub", quand: "Mois 6" },
  { source: "Mobile Money (Mvola…)", montant: "Commission transaction", quand: "An 2" },
];

const projections = [
  { periode: "Mois 1–3", annonces: "0 – 200", revenus: "0 Ar", couleur: "#E0E0E0" },
  { periode: "Mois 4–6", annonces: "200 – 1 000", revenus: "100K – 300K Ar/mois", couleur: "#D4A843" },
  { periode: "Mois 7–12", annonces: "1 000 – 5 000", revenus: "500K – 1,5M Ar/mois", couleur: "#007A33" },
  { periode: "An 2", annonces: "10 000 – 30 000", revenus: "2M – 8M Ar/mois", couleur: "#C8102E" },
  { periode: "An 3", annonces: "50 000+", revenus: "10M – 30M Ar/mois", couleur: "#0D0D0D" },
];

const risques = [
  {
    niveau: "Moyen",
    couleur: "#D4A843",
    titre: "Adoption lente",
    desc: "Les Malgaches ne connaissent pas encore le réflexe petites annonces en ligne.",
    solution: "Campagne éducative via Elah sy Beloha + tutoriels vidéo IA. La communauté existante est le filet de sécurité.",
  },
  {
    niveau: "Moyen",
    couleur: "#D4A843",
    titre: "Connexion 3G lente",
    desc: "80% des utilisateurs seront sur mobile avec une connexion limitée.",
    solution: "Sharetribe est optimisé mobile. Images compressées WebP, chargement progressif.",
  },
  {
    niveau: "Élevé",
    couleur: "#C8102E",
    titre: "Arnaques & fraudes",
    desc: "Les plateformes de petites annonces attirent les escrocs. Une arnaque virale peut tuer la confiance.",
    solution: "Modération manuelle des 3 premiers mois. Système de signalement natif. Badge vendeur vérifié.",
  },
  {
    niveau: "Faible",
    couleur: "#007A33",
    titre: "Dépendance Sharetribe",
    desc: "Si Sharetribe ferme ou augmente ses prix brutalement, migration difficile.",
    solution: "Sharetribe existe depuis 2011, solide et profitable. Export des données possible à tout moment.",
  },
  {
    niveau: "Faible",
    couleur: "#007A33",
    titre: "Rentabilité lente",
    desc: "12 à 18 mois avant d'être rentable — risque financier réel.",
    solution: "Revenus parallèles maintenus. Budget Year 1 maîtrisé à ~1 200$ (5,6M Ar).",
  },
];

const budget = [
  { poste: "Sharetribe Build (construction)", prix: "39$/mois", ar: "~183 000 Ar" },
  { poste: "Sharetribe Lite (lancement)", prix: "99$/mois", ar: "~465 000 Ar" },
  { poste: "Nom de domaine", prix: "15$/an", ar: "~70 000 Ar/an" },
  { poste: "Campagne Facebook lancement", prix: "50–100$", ar: "~235 000 – 470 000 Ar" },
];

const phases = [
  {
    numero: "01",
    titre: "Construction",
    duree: "Mois 1–2",
    couleur: colors.or,
    actions: [
      "Ouverture compte Sharetribe (14j gratuits)",
      "Personnalisation : nom, couleurs, logo",
      "Configuration des 10 catégories malgaches",
      "Publication des 50 premières annonces manuelles",
      "Test avec cercle proche",
    ],
  },
  {
    numero: "02",
    titre: "Lancement bêta",
    duree: "Mois 3–5",
    couleur: colors.vert,
    actions: [
      "Annonce officielle sur Elah sy Beloha",
      "Campagne Facebook ciblée Antananarivo",
      "Modération active 1–2h/jour",
      "Collecte de feedback utilisateurs",
      "Ajustements selon retours terrain",
    ],
  },
  {
    numero: "03",
    titre: "Monétisation",
    duree: "Mois 6+",
    couleur: colors.rouge,
    actions: [
      "Activation annonces sponsorisées",
      "Lancement abonnements vendeurs pro",
      "Intégration Mobile Money (Mvola, Orange)",
      "Extension autres villes de Madagascar",
      "Réflexion app mobile Android/iOS",
    ],
  },
];

export default function GasyMarket() {
  const [activeSection, setActiveSection] = useState("Accueil");

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActiveSection(id);
  };

  return (
    <div style={{ fontFamily: "'Georgia', serif", background: colors.gris, color: colors.texte, minHeight: "100vh" }}>
      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: "rgba(13,13,13,0.97)", backdropFilter: "blur(10px)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 32px", height: 60,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 22 }}>🇲🇬</span>
          <span style={{ color: colors.or, fontWeight: "bold", fontSize: 18, letterSpacing: 1 }}>GASY MARKET</span>
        </div>
        <div style={{ display: "flex", gap: 4 }}>
          {sections.map((s) => (
            <button
              key={s}
              onClick={() => scrollTo(s)}
              style={{
                background: "none", border: "none", cursor: "pointer",
                color: activeSection === s ? colors.or : "#AAA",
                fontSize: 12, padding: "6px 12px", borderRadius: 4,
                fontFamily: "'Arial', sans-serif",
                transition: "color 0.2s",
              }}
            >
              {s}
            </button>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <section id="Accueil" style={{
        minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
        background: `linear-gradient(135deg, ${colors.nuit} 0%, ${colors.ardoise} 60%, #0A2A1A 100%)`,
        position: "relative", overflow: "hidden", paddingTop: 60,
      }}>
        {/* Décoration fond */}
        <div style={{
          position: "absolute", inset: 0, opacity: 0.04,
          backgroundImage: "repeating-linear-gradient(0deg, #fff 0px, #fff 1px, transparent 1px, transparent 60px), repeating-linear-gradient(90deg, #fff 0px, #fff 1px, transparent 1px, transparent 60px)",
        }} />
        <div style={{
          position: "absolute", top: "20%", right: "10%",
          width: 300, height: 300, borderRadius: "50%",
          background: `radial-gradient(circle, ${colors.vert}22, transparent 70%)`,
        }} />
        <div style={{
          position: "absolute", bottom: "15%", left: "5%",
          width: 200, height: 200, borderRadius: "50%",
          background: `radial-gradient(circle, ${colors.rouge}22, transparent 70%)`,
        }} />

        <div style={{ textAlign: "center", maxWidth: 780, padding: "0 24px", position: "relative" }}>
          <div style={{
            display: "inline-block", background: `${colors.or}22`,
            border: `1px solid ${colors.or}55`, borderRadius: 100,
            padding: "6px 20px", marginBottom: 32,
            color: colors.or, fontSize: 12, fontFamily: "Arial, sans-serif", letterSpacing: 2,
          }}>
            DOSSIER DE PRÉSENTATION · 2026
          </div>

          <h1 style={{
            fontSize: "clamp(48px, 8vw, 96px)", fontWeight: "bold",
            color: colors.blanc, margin: "0 0 8px",
            lineHeight: 1, letterSpacing: -2,
          }}>
            GASY
          </h1>
          <h1 style={{
            fontSize: "clamp(48px, 8vw, 96px)", fontWeight: "bold",
            color: colors.or, margin: "0 0 32px",
            lineHeight: 1, letterSpacing: -2,
          }}>
            MARKET
          </h1>

          <p style={{
            fontSize: 20, color: "#CCC", lineHeight: 1.7, marginBottom: 48,
            fontStyle: "italic",
          }}>
            Le premier site de petites annonces structuré de Madagascar.<br />
            Leboncoin n'existe pas encore ici — nous allons le créer.
          </p>

          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <button
              onClick={() => scrollTo("Le Projet")}
              style={{
                background: colors.or, color: colors.nuit,
                border: "none", borderRadius: 8, padding: "14px 32px",
                fontWeight: "bold", fontSize: 15, cursor: "pointer",
                fontFamily: "Arial, sans-serif",
              }}
            >
              Découvrir le projet →
            </button>
            <button
              onClick={() => scrollTo("Potentiel")}
              style={{
                background: "transparent", color: colors.blanc,
                border: `1px solid #555`, borderRadius: 8, padding: "14px 32px",
                fontSize: 15, cursor: "pointer", fontFamily: "Arial, sans-serif",
              }}
            >
              Voir le potentiel
            </button>
          </div>
        </div>
      </section>

      {/* STATS */}
      <div style={{
        background: colors.rouge, padding: "40px 32px",
        display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 40,
      }}>
        {stats.map((s, i) => (
          <div key={i} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 36, fontWeight: "bold", color: colors.blanc }}>{s.valeur}</div>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.75)", fontFamily: "Arial, sans-serif", marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* LE PROJET */}
      <section id="Le Projet" style={{ padding: "100px 32px", maxWidth: 1100, margin: "0 auto" }}>
        <Label>Le Projet</Label>
        <h2 style={{ fontSize: "clamp(32px, 5vw, 52px)", fontWeight: "bold", marginBottom: 24, lineHeight: 1.2 }}>
          Madagascar mérite sa propre<br />
          <span style={{ color: colors.rouge }}>plateforme de confiance.</span>
        </h2>
        <p style={{ fontSize: 18, color: colors.muted, maxWidth: 680, lineHeight: 1.8, marginBottom: 64 }}>
          Aujourd'hui, les Malgaches utilisent des groupes Facebook désorganisés, le bouche à oreille,
          ou des plateformes étrangères inadaptées. <strong>Le marché existe. La solution n'existe pas encore.</strong>
        </p>

        {/* Problème vs Solution */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 64 }}>
          <div style={{ background: "#FFF5F5", border: "1px solid #FFD0D0", borderRadius: 16, padding: 32 }}>
            <div style={{ fontSize: 24, marginBottom: 16 }}>❌</div>
            <h3 style={{ fontSize: 20, fontWeight: "bold", marginBottom: 16, color: colors.rouge }}>Le problème actuel</h3>
            {["Groupes Facebook : sans recherche, sans sécurité", "Bouche à oreille : limité géographiquement", "OLX : quasi absent à Madagascar", "Aucune confiance vendeur / acheteur"].map((p, i) => (
              <div key={i} style={{ fontSize: 14, fontFamily: "Arial, sans-serif", color: colors.texte, marginBottom: 10, display: "flex", gap: 10, alignItems: "flex-start" }}>
                <span style={{ color: colors.rouge, marginTop: 2 }}>•</span>{p}
              </div>
            ))}
          </div>
          <div style={{ background: "#F0FFF5", border: "1px solid #B0E8C8", borderRadius: 16, padding: 32 }}>
            <div style={{ fontSize: 24, marginBottom: 16 }}>✅</div>
            <h3 style={{ fontSize: 20, fontWeight: "bold", marginBottom: 16, color: colors.vert }}>Notre solution</h3>
            {["Plateforme structurée avec catégories claires", "Messagerie sécurisée intégrée", "Profils vendeurs vérifiés et notés", "Accessible sur mobile, rapide sur 3G"].map((p, i) => (
              <div key={i} style={{ fontSize: 14, fontFamily: "Arial, sans-serif", color: colors.texte, marginBottom: 10, display: "flex", gap: 10, alignItems: "flex-start" }}>
                <span style={{ color: colors.vert, marginTop: 2 }}>•</span>{p}
              </div>
            ))}
          </div>
        </div>

        {/* Catégories */}
        <h3 style={{ fontSize: 22, fontWeight: "bold", marginBottom: 24 }}>10 catégories au lancement</h3>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          {categories.map((c, i) => (
            <div key={i} style={{
              background: colors.blanc, border: "1px solid #E0E0E0",
              borderRadius: 100, padding: "10px 20px",
              display: "flex", alignItems: "center", gap: 8,
              fontSize: 14, fontFamily: "Arial, sans-serif",
              boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
            }}>
              {c.emoji} {c.nom}
            </div>
          ))}
        </div>
      </section>

      {/* L'OUTIL */}
      <section id="L'Outil" style={{ background: colors.nuit, padding: "100px 32px", color: colors.blanc }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <Label light>L'Outil</Label>
          <h2 style={{ fontSize: "clamp(32px, 5vw, 52px)", fontWeight: "bold", marginBottom: 16, lineHeight: 1.2 }}>
            Construit sur <span style={{ color: colors.or }}>Sharetribe</span>
          </h2>
          <p style={{ fontSize: 17, color: "#AAA", maxWidth: 600, lineHeight: 1.8, marginBottom: 64, fontFamily: "Arial, sans-serif" }}>
            La seule plateforme no-code conçue spécifiquement pour les marketplaces. Utilisée par 1 000+ fondateurs dans 50 pays depuis 2011.
          </p>

          {/* Features */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20, marginBottom: 64 }}>
            {features.map((f, i) => (
              <div key={i} style={{
                background: "#1A1A2E", border: "1px solid #333",
                borderRadius: 16, padding: 28,
                transition: "border-color 0.2s",
              }}>
                <div style={{ fontSize: 28, marginBottom: 12 }}>{f.icon}</div>
                <h4 style={{ fontSize: 17, fontWeight: "bold", marginBottom: 8, color: colors.blanc }}>{f.titre}</h4>
                <p style={{ fontSize: 13, color: "#888", lineHeight: 1.7, fontFamily: "Arial, sans-serif", margin: 0 }}>{f.desc}</p>
              </div>
            ))}
          </div>

          {/* Budget */}
          <div style={{ background: "#1A1A2E", border: `1px solid ${colors.or}44`, borderRadius: 20, padding: 40 }}>
            <h3 style={{ fontSize: 22, fontWeight: "bold", marginBottom: 32, color: colors.or }}>Budget technologique Year 1</h3>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "Arial, sans-serif" }}>
                <thead>
                  <tr>
                    {["Poste", "Coût USD", "Équivalent Ar"].map((h) => (
                      <th key={h} style={{ textAlign: "left", padding: "10px 16px", fontSize: 12, color: "#666", borderBottom: "1px solid #333", fontWeight: "normal" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {budget.map((b, i) => (
                    <tr key={i}>
                      <td style={{ padding: "14px 16px", fontSize: 14, color: "#DDD", borderBottom: "1px solid #222" }}>{b.poste}</td>
                      <td style={{ padding: "14px 16px", fontSize: 14, color: colors.or, fontWeight: "bold", borderBottom: "1px solid #222" }}>{b.prix}</td>
                      <td style={{ padding: "14px 16px", fontSize: 14, color: "#888", borderBottom: "1px solid #222" }}>{b.ar}</td>
                    </tr>
                  ))}
                  <tr>
                    <td style={{ padding: "16px", fontSize: 15, fontWeight: "bold", color: colors.blanc }}>TOTAL Year 1 estimé</td>
                    <td style={{ padding: "16px", fontSize: 15, fontWeight: "bold", color: colors.or }}>~1 200$</td>
                    <td style={{ padding: "16px", fontSize: 15, fontWeight: "bold", color: colors.or }}>~5 640 000 Ar</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p style={{ fontSize: 12, color: "#555", fontFamily: "Arial, sans-serif", marginTop: 16 }}>
              * Taux approximatif 1$ = 4 700 Ar · Essai gratuit 14 jours sans carte bancaire
            </p>
          </div>
        </div>
      </section>

      {/* PHASES */}
      <section style={{ padding: "100px 32px", maxWidth: 1100, margin: "0 auto" }}>
        <Label>Plan de lancement</Label>
        <h2 style={{ fontSize: "clamp(32px, 5vw, 52px)", fontWeight: "bold", marginBottom: 64, lineHeight: 1.2 }}>
          3 phases pour passer de<br />
          <span style={{ color: colors.vert }}>l'idée à la référence nationale.</span>
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 28 }}>
          {phases.map((p) => (
            <div key={p.numero} style={{
              background: colors.blanc, borderRadius: 20,
              border: `2px solid ${p.couleur}`,
              padding: 36, position: "relative", overflow: "hidden",
            }}>
              <div style={{
                position: "absolute", top: -20, right: -10,
                fontSize: 80, fontWeight: "bold", color: `${p.couleur}15`,
                fontFamily: "Arial, sans-serif", lineHeight: 1,
              }}>{p.numero}</div>
              <div style={{
                display: "inline-block", background: p.couleur,
                color: "#fff", borderRadius: 100, padding: "4px 14px",
                fontSize: 11, fontFamily: "Arial, sans-serif", marginBottom: 16,
              }}>{p.duree}</div>
              <h3 style={{ fontSize: 22, fontWeight: "bold", marginBottom: 20 }}>{p.titre}</h3>
              {p.actions.map((a, i) => (
                <div key={i} style={{
                  display: "flex", gap: 10, marginBottom: 10,
                  fontSize: 13, fontFamily: "Arial, sans-serif", color: colors.muted,
                  alignItems: "flex-start",
                }}>
                  <span style={{ color: p.couleur, fontWeight: "bold", flexShrink: 0 }}>→</span>{a}
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* POTENTIEL */}
      <section id="Potentiel" style={{ background: `linear-gradient(135deg, #0A2A1A, ${colors.ardoise})`, padding: "100px 32px", color: colors.blanc }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <Label light>Potentiel financier</Label>
          <h2 style={{ fontSize: "clamp(32px, 5vw, 52px)", fontWeight: "bold", marginBottom: 16, lineHeight: 1.2 }}>
            Un marché de <span style={{ color: colors.or }}>plusieurs milliards d'Ariary</span><br />
            qui attend d'être structuré.
          </h2>
          <p style={{ fontSize: 17, color: "#AAA", maxWidth: 600, lineHeight: 1.8, marginBottom: 64, fontFamily: "Arial, sans-serif" }}>
            La patience est la clé. Les premières revenus arrivent au mois 4. La vraie rentabilité, entre 12 et 18 mois.
          </p>

          {/* Revenus */}
          <h3 style={{ fontSize: 20, fontWeight: "bold", marginBottom: 24, color: colors.or }}>Sources de revenus</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16, marginBottom: 64 }}>
            {revenus.map((r, i) => (
              <div key={i} style={{
                background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 14, padding: 24,
              }}>
                <div style={{
                  display: "inline-block", background: `${colors.or}22`,
                  color: colors.or, borderRadius: 100, padding: "3px 12px",
                  fontSize: 11, fontFamily: "Arial, sans-serif", marginBottom: 12,
                }}>Dès {r.quand}</div>
                <h4 style={{ fontSize: 16, fontWeight: "bold", marginBottom: 8 }}>{r.source}</h4>
                <p style={{ fontSize: 13, color: "#AAA", fontFamily: "Arial, sans-serif", margin: 0 }}>{r.montant}</p>
              </div>
            ))}
          </div>

          {/* Projections */}
          <h3 style={{ fontSize: 20, fontWeight: "bold", marginBottom: 24, color: colors.or }}>Projections de croissance</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {projections.map((p, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center", gap: 20,
                background: "rgba(255,255,255,0.04)", borderRadius: 12,
                padding: "18px 24px",
              }}>
                <div style={{ width: 90, fontSize: 13, fontFamily: "Arial, sans-serif", color: "#AAA", flexShrink: 0 }}>{p.periode}</div>
                <div style={{ flex: 1, background: "#111", borderRadius: 6, height: 8, overflow: "hidden" }}>
                  <div style={{
                    height: "100%", borderRadius: 6,
                    background: p.couleur,
                    width: `${[5, 20, 40, 75, 100][i]}%`,
                    transition: "width 1s ease",
                  }} />
                </div>
                <div style={{ width: 220, fontSize: 14, fontFamily: "Arial, sans-serif", color: colors.blanc, textAlign: "right" }}>{p.revenus}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RISQUES */}
      <section id="Risques" style={{ padding: "100px 32px", maxWidth: 1100, margin: "0 auto" }}>
        <Label>Risques & Mitigation</Label>
        <h2 style={{ fontSize: "clamp(32px, 5vw, 52px)", fontWeight: "bold", marginBottom: 16, lineHeight: 1.2 }}>
          Honnêteté totale<br />
          <span style={{ color: colors.rouge }}>sur les obstacles.</span>
        </h2>
        <p style={{ fontSize: 17, color: colors.muted, maxWidth: 600, lineHeight: 1.8, marginBottom: 64 }}>
          Chaque risque a une réponse concrète. L'objectif n'est pas d'éviter les problèmes, c'est d'anticiper les solutions.
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {risques.map((r, i) => (
            <div key={i} style={{
              background: colors.blanc, borderRadius: 16, padding: 32,
              border: "1px solid #EEE", display: "grid",
              gridTemplateColumns: "120px 1fr 1fr", gap: 24,
              alignItems: "start",
            }}>
              <div>
                <div style={{
                  display: "inline-block", background: `${r.couleur}18`,
                  color: r.couleur, borderRadius: 100, padding: "6px 16px",
                  fontSize: 12, fontFamily: "Arial, sans-serif", fontWeight: "bold",
                }}>{r.niveau}</div>
              </div>
              <div>
                <h4 style={{ fontSize: 17, fontWeight: "bold", marginBottom: 8 }}>{r.titre}</h4>
                <p style={{ fontSize: 14, color: colors.muted, fontFamily: "Arial, sans-serif", margin: 0, lineHeight: 1.6 }}>{r.desc}</p>
              </div>
              <div style={{ background: "#F8F8F8", borderRadius: 12, padding: 20 }}>
                <div style={{ fontSize: 11, fontFamily: "Arial, sans-serif", color: colors.muted, marginBottom: 6, textTransform: "uppercase", letterSpacing: 1 }}>Solution</div>
                <p style={{ fontSize: 13, fontFamily: "Arial, sans-serif", color: colors.texte, margin: 0, lineHeight: 1.6 }}>{r.solution}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* AVANTAGES FONDATEUR */}
      <section style={{ background: colors.rouge, padding: "80px 32px", color: colors.blanc }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: "bold", marginBottom: 16 }}>
            Pourquoi nous avons une longueur d'avance
          </h2>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.75)", marginBottom: 48, fontFamily: "Arial, sans-serif" }}>
            Ce projet n'est pas porté par un entrepreneur qui part de zéro.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 20 }}>
            {[
              { icon: "📣", titre: "Elah sy Beloha", desc: "Audience malgache active disponible dès le lancement" },
              { icon: "🤖", titre: "Maîtrise IA", desc: "Visuels, publicités et tutoriels produits à coût quasi nul" },
              { icon: "🇲🇬", titre: "Culture locale", desc: "Connaissance profonde des réalités malgaches" },
              { icon: "🎯", titre: "Mindset entrepreneur", desc: "Vision long terme, pas attente de revenus immédiats" },
            ].map((a, i) => (
              <div key={i} style={{
                background: "rgba(255,255,255,0.1)", borderRadius: 16,
                padding: 28, textAlign: "center",
              }}>
                <div style={{ fontSize: 32, marginBottom: 12 }}>{a.icon}</div>
                <h4 style={{ fontSize: 16, fontWeight: "bold", marginBottom: 8 }}>{a.titre}</h4>
                <p style={{ fontSize: 13, color: "rgba(255,255,255,0.75)", fontFamily: "Arial, sans-serif", margin: 0 }}>{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REJOINDRE */}
      <section id="Rejoindre" style={{
        background: colors.nuit, padding: "120px 32px",
        color: colors.blanc, textAlign: "center",
      }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <div style={{ fontSize: 48, marginBottom: 24 }}>🤝</div>
          <h2 style={{ fontSize: "clamp(32px, 5vw, 56px)", fontWeight: "bold", marginBottom: 24, lineHeight: 1.2 }}>
            Rejoindre l'aventure<br />
            <span style={{ color: colors.or }}>Gasy Market</span>
          </h2>
          <p style={{ fontSize: 18, color: "#AAA", lineHeight: 1.8, marginBottom: 48, fontFamily: "Arial, sans-serif" }}>
            Le marché est libre. La technologie est accessible. L'audience existe déjà.
            Il manque une équipe qui croit au potentiel du marché malgache.
          </p>

          <div style={{
            background: "rgba(255,255,255,0.05)", border: `1px solid ${colors.or}44`,
            borderRadius: 20, padding: 40, marginBottom: 48, textAlign: "left",
          }}>
            <h3 style={{ fontSize: 18, fontWeight: "bold", marginBottom: 24, color: colors.or }}>Ce que nous construisons ensemble</h3>
            {[
              "La première plateforme nationale de petites annonces de Madagascar",
              "Un actif digital qui prend de la valeur avec chaque annonce publiée",
              "Une marque reconnue dans un marché sans concurrent structuré",
              "Un revenu passif croissant à mesure que la communauté grandit",
            ].map((item, i) => (
              <div key={i} style={{
                display: "flex", gap: 14, marginBottom: 14,
                fontSize: 15, fontFamily: "Arial, sans-serif", color: "#CCC",
                alignItems: "flex-start",
              }}>
                <span style={{ color: colors.or, marginTop: 2 }}>✓</span>{item}
              </div>
            ))}
          </div>

          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <div style={{
              background: colors.or, color: colors.nuit,
              borderRadius: 10, padding: "16px 40px",
              fontWeight: "bold", fontSize: 16, fontFamily: "Arial, sans-serif",
            }}>
              Démarrage : Essai gratuit 14 jours →
            </div>
          </div>

          <p style={{ fontSize: 13, color: "#444", fontFamily: "Arial, sans-serif", marginTop: 32 }}>
            Investissement Year 1 · ~5 640 000 Ar · Sharetribe.com · Aucune ligne de code requise
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <div style={{
        background: "#080808", padding: "24px 32px",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        flexWrap: "wrap", gap: 16,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 18 }}>🇲🇬</span>
          <span style={{ color: colors.or, fontWeight: "bold", fontFamily: "Arial, sans-serif", fontSize: 14 }}>GASY MARKET · 2026</span>
        </div>
        <div style={{ color: "#444", fontSize: 12, fontFamily: "Arial, sans-serif" }}>
          Dossier confidentiel · Projet en cours de développement
        </div>
      </div>
    </div>
  );
}

function Label({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <div style={{
      display: "inline-block",
      fontSize: 11, fontFamily: "Arial, sans-serif",
      letterSpacing: 3, textTransform: "uppercase",
      color: light ? "#666" : colors.rouge,
      borderBottom: `2px solid ${light ? "#333" : colors.rouge}`,
      paddingBottom: 6, marginBottom: 24,
    }}>
      {children}
    </div>
  );
}