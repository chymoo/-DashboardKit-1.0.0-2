import { Link } from "react-router";
import { useState } from "react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { ScrollToTop } from "../components/ScrollToTop";
import { User, Mail, Lock, Phone, Check, Eye, EyeOff, AlertCircle } from "lucide-react";

export function RegisterPage() {
  const [form, setForm] = useState({
    nom: "",
    prenom: "",
    email: "",
    email2: "",
    telephone: "",
    password: "",
    password2: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    // Clear error for this field when user starts typing
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!form.nom.trim()) newErrors.nom = "Le nom est requis";
    if (!form.prenom.trim()) newErrors.prenom = "Le prénom est requis";
    
    if (!form.email.trim()) {
      newErrors.email = "L'email est requis";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Email invalide";
    }
    
    if (form.email !== form.email2) {
      newErrors.email2 = "Les emails ne correspondent pas";
    }
    
    if (!form.password) {
      newErrors.password = "Le mot de passe est requis";
    } else if (form.password.length < 6) {
      newErrors.password = "Le mot de passe doit contenir au moins 6 caractères";
    }
    
    if (form.password !== form.password2) {
      newErrors.password2 = "Les mots de passe ne correspondent pas";
    }
    
    if (!acceptTerms) {
      newErrors.terms = "Vous devez accepter les conditions d'utilisation";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      console.log("Formulaire d'inscription:", form);
      // Here you would typically call your registration API
      alert("Inscription réussie !");
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <ScrollToTop />

      <section className="py-20 bg-white">
        <main style={{ padding: "20px" }} className="max-w-2xl mx-auto">
          <h1 style={{ fontSize: "50px", textAlign: "center", textDecoration: "underline" }} className="mb-12">
            Inscription
          </h1>

          <section>
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Créer un compte</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Nom et Prénom - deux colonnes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Nom */}
                <div>
                  <label className="block text-gray-700 mb-2 flex items-center gap-2">
                    <User size={18} className="text-[#2d5016]" />
                    Nom <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="nom"
                    placeholder="Votre nom"
                    value={form.nom}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border ${errors.nom ? 'border-red-500' : 'border-gray-300'} focus:outline-none focus:ring-2 focus:ring-[#2d5016] focus:border-transparent shadow-sm transition-all duration-200`}
                  />
                  {errors.nom && <p className="text-red-500 text-sm mt-1 flex items-center gap-1"><AlertCircle size={14} />{errors.nom}</p>}
                </div>

                {/* Prénom */}
                <div>
                  <label className="block text-gray-700 mb-2 flex items-center gap-2">
                    <User size={18} className="text-[#2d5016]" />
                    Prénom <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="prenom"
                    placeholder="Votre prénom"
                    value={form.prenom}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border ${errors.prenom ? 'border-red-500' : 'border-gray-300'} focus:outline-none focus:ring-2 focus:ring-[#2d5016] focus:border-transparent shadow-sm transition-all duration-200`}
                  />
                  {errors.prenom && <p className="text-red-500 text-sm mt-1 flex items-center gap-1"><AlertCircle size={14} />{errors.prenom}</p>}
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-gray-700 mb-2 flex items-center gap-2">
                  <Mail size={18} className="text-[#2d5016]" />
                  E-mail <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="exemple@email.com"
                  value={form.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border ${errors.email ? 'border-red-500' : 'border-gray-300'} focus:outline-none focus:ring-2 focus:ring-[#2d5016] focus:border-transparent shadow-sm transition-all duration-200`}
                />
                {errors.email && <p className="text-red-500 text-sm mt-1 flex items-center gap-1"><AlertCircle size={14} />{errors.email}</p>}
              </div>

              {/* Confirmation Email */}
              <div>
                <label className="block text-gray-700 mb-2 flex items-center gap-2">
                  <Mail size={18} className="text-[#2d5016]" />
                  Confirmer l'e-mail <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email2"
                  placeholder="Confirmer votre email"
                  value={form.email2}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border ${errors.email2 ? 'border-red-500' : 'border-gray-300'} focus:outline-none focus:ring-2 focus:ring-[#2d5016] focus:border-transparent shadow-sm transition-all duration-200`}
                />
                {errors.email2 && <p className="text-red-500 text-sm mt-1 flex items-center gap-1"><AlertCircle size={14} />{errors.email2}</p>}
              </div>

              {/* Téléphone */}
              <div>
                <label className="block text-gray-700 mb-2 flex items-center gap-2">
                  <Phone size={18} className="text-[#2d5016]" />
                  Téléphone
                </label>
                <input
                  type="tel"
                  name="telephone"
                  placeholder="+216 27 215 820"
                  value={form.telephone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#2d5016] focus:border-transparent shadow-sm transition-all duration-200"
                />
              </div>

              {/* Mot de passe */}
              <div>
                <label className="block text-gray-700 mb-2 flex items-center gap-2">
                  <Lock size={18} className="text-[#2d5016]" />
                  Mot de passe <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Au moins 6 caractères"
                    value={form.password}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border ${errors.password ? 'border-red-500' : 'border-gray-300'} focus:outline-none focus:ring-2 focus:ring-[#2d5016] focus:border-transparent shadow-sm transition-all duration-200`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                {errors.password && <p className="text-red-500 text-sm mt-1 flex items-center gap-1"><AlertCircle size={14} />{errors.password}</p>}
              </div>

              {/* Confirmation mot de passe */}
              <div>
                <label className="block text-gray-700 mb-2 flex items-center gap-2">
                  <Lock size={18} className="text-[#2d5016]" />
                  Confirmer le mot de passe <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="password2"
                    placeholder="Confirmer votre mot de passe"
                    value={form.password2}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border ${errors.password2 ? 'border-red-500' : 'border-gray-300'} focus:outline-none focus:ring-2 focus:ring-[#2d5016] focus:border-transparent shadow-sm transition-all duration-200`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                {errors.password2 && <p className="text-red-500 text-sm mt-1 flex items-center gap-1"><AlertCircle size={14} />{errors.password2}</p>}
              </div>

              {/* Conditions d'utilisation */}
              <div className="flex items-start gap-3">
                <button
                  type="button"
                  onClick={() => setAcceptTerms(!acceptTerms)}
                  className={`mt-1 w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${acceptTerms ? 'bg-[#2d5016] border-[#2d5016]' : 'border-gray-300'}`}
                >
                  {acceptTerms && <Check size={14} className="text-white" />}
                </button>
                <label className="text-gray-700 cursor-pointer">
                  J'accepte les{" "}
                  <a href="#" className="text-[#2d5016] hover:underline">
                    conditions générales d'utilisation
                  </a>{" "}
                  et la{" "}
                  <a href="#" className="text-[#2d5016] hover:underline">
                    politique de confidentialité
                  </a>
                  <span className="text-red-500">*</span>
                </label>
              </div>
              {errors.terms && <p className="text-red-500 text-sm flex items-center gap-1"><AlertCircle size={14} />{errors.terms}</p>}

              {/* Bouton d'inscription */}
              <button
                type="submit"
                className="w-full bg-[#2d5016] text-white py-4 rounded-xl hover:bg-[#234012] transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1 mt-8"
              >
                S'inscrire
              </button>

              {/* Lien vers connexion */}
              <div className="text-center mt-6">
                <p className="text-gray-600">
                  Vous avez déjà un compte ?{" "}
                  <Link to="/connexion" className="text-[#2d5016] hover:underline font-semibold">
                    Se connecter
                  </Link>
                </p>
              </div>
            </form>
          </section>
        </main>
      </section>

      <Footer />
    </div>
  );
}