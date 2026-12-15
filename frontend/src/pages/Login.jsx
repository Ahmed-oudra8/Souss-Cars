import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import api from "../services/api";
import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [isRegister, setIsRegister] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      let response;
      let role;

      if (isRegister) {
        // Inscription Client uniquement
        response = await api.post("/register", form);
        role = "client";

      } else {
        // Connexion unique Client / Admin
        response = await api.post("/auth/login", {
          email: form.email,
          password: form.password,
        });

        role = response.data.role;
      }

      const data = response.data;

      // Sauvegarder authentification
      localStorage.setItem("souss_token", data.token);
      localStorage.setItem("souss_role", role);
      localStorage.setItem("souss_user", JSON.stringify(data.user));

      // Redirection selon le rôle
      if (role === "admin") {
        navigate("/admin/dashboard");
        return;
      }

      // Redirection Client
      const requestedPage = location.state?.from;

      navigate(requestedPage || "/client/dashboard");

    } catch (err) {
      if (err.response?.data?.errors) {
        const errors = err.response.data.errors;
        setError(Object.values(errors).flat().join(" "));
      } else {
        setError(
          err.response?.data?.message ||
          "Une erreur est survenue. Réessayez."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">

      <div className="login-container">

        {/* HEADER */}
        <div className="login-header">
          <h1>
            SOUSS <span>CARS</span>
          </h1>

          <p>Bienvenue sur votre espace</p>
        </div>

        {/* TITLE */}
        <h2>
          {isRegister ? "Créer un compte" : "Connexion"}
        </h2>

        <p className="login-description">
          {isRegister
            ? "Créez votre compte pour réserver votre voiture."
            : "Connectez-vous pour accéder à votre espace."}
        </p>

        {/* FORM */}
        <form onSubmit={handleSubmit}>

          {isRegister && (
            <div className="form-group">

              <label>Nom complet</label>

              <input
                type="text"
                name="name"
                placeholder="Votre nom"
                value={form.name}
                onChange={handleChange}
                required
              />

            </div>
          )}

          <div className="form-group">

            <label>Adresse email</label>

            <input
              type="email"
              name="email"
              placeholder="exemple@email.com"
              value={form.email}
              onChange={handleChange}
              required
            />

          </div>

          <div className="form-group">

            <label>Mot de passe</label>

            <input
              type="password"
              name="password"
              placeholder="Votre mot de passe"
              value={form.password}
              onChange={handleChange}
              required
              minLength={8}
            />

          </div>

          {isRegister && (
            <div className="form-group">

              <label>Confirmer le mot de passe</label>

              <input
                type="password"
                name="password_confirmation"
                placeholder="Confirmer le mot de passe"
                value={form.password_confirmation}
                onChange={handleChange}
                required
              />

            </div>
          )}

          {/* ERROR */}
          {error && (
            <div className="login-error">
              {error}
            </div>
          )}

          {/* BUTTON */}
          <button
            type="submit"
            className="login-submit"
            disabled={loading}
          >
            {loading
              ? "Chargement..."
              : isRegister
              ? "Créer mon compte"
              : "Se connecter"}
          </button>

        </form>

        {/* SWITCH REGISTER / LOGIN */}
        <div className="login-switch">

          {isRegister
            ? "Vous avez déjà un compte ? "
            : "Vous n'avez pas de compte ? "}

          <button
            type="button"
            onClick={() => {
              setIsRegister(!isRegister);
              setError("");
            }}
          >
            {isRegister ? "Se connecter" : "Créer un compte"}
          </button>

        </div>

      </div>

    </div>
  );
}

export default Login;