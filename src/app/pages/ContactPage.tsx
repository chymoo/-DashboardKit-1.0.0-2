import { Link } from "react-router";
import { Star, ArrowUp } from "lucide-react";
import { useState, useEffect } from "react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { ScrollToTop } from "../components/ScrollToTop";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Calendar, Clock, Users, Mail, Phone, User, Check ,MessageSquare} from "lucide-react";

export function ContactPage() {
  const [form, setForm] = useState({
    nom: "",
    email: "",
    email2: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(form);
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <ScrollToTop />

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-5xl font-bold text-center mb-12" style={{ textDecoration: "underline" }}>
            Contact
          </h1>

          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Service Client</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Nom */}
              <div>
                <label className="block text-gray-700 mb-2 flex items-center gap-2">
                  <User size={18} className="text-[#2d5016]" />
                  Nom :
                </label>
                <input
                  type="text"
                  name="nom"
                  placeholder="Taper votre nom"
                  value={form.nom}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#2d5016] focus:border-transparent shadow-sm transition-all duration-200"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-gray-700 mb-2 flex items-center gap-2">
                  <Mail size={18} className="text-[#2d5016]" />
                  E-mail :
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="Taper votre email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#2d5016] focus:border-transparent shadow-sm transition-all duration-200"
                />
              </div>

              {/* Email confirmation */}
              <div>
                <label className="block text-gray-700 mb-2 flex items-center gap-2">
                  <Mail size={18} className="text-[#2d5016]" />
                  Validation d'e-mail :
                </label>
                <input
                  type="email"
                  name="email2"
                  placeholder="Confirmer votre email"
                  value={form.email2}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#2d5016] focus:border-transparent shadow-sm transition-all duration-200"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-gray-700 mb-2 flex items-center gap-2">
                  <MessageSquare size={18} className="text-[#2d5016]" />
                  Message :
                </label>
                <textarea
                  name="message"
                  placeholder="Taper votre message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#2d5016] focus:border-transparent shadow-sm transition-all duration-200 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#2d5016] text-white py-4 rounded-xl hover:bg-[#234012] transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1 mt-8"
              >
                Envoyer
              </button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
