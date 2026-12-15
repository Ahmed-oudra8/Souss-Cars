import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faUser,
  faEnvelope,
  faPhone,
  faIdCard,
  faCar,
  faCalendarCheck,
  faClock,
  faCheckCircle,
  faArrowRight,
  faSignOutAlt,
  faLocationDot
} from "@fortawesome/free-solid-svg-icons";

import api from "../services/api";
import "./ClientDashboard.css";

function ClientDashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [backgroundIndex, setBackgroundIndex] = useState(0);

  const apiOrigin = api.defaults.baseURL.replace(/\/api\/?$/, "");

  // URL des images
  const imageUrl = (path) => {
    if (!path) return null;
    if (path.startsWith("http")) return path;

    return `${apiOrigin}/storage/${path}`;
  };

  // Vérification et chargement
  useEffect(() => {
    const token = localStorage.getItem("souss_token");
    const role = localStorage.getItem("souss_role");
    const savedUser = localStorage.getItem("souss_user");

    if (!token || role !== "client") {
      navigate("/login");
      return;
    }

    try {
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
    } catch {
      localStorage.removeItem("souss_user");
    }

    fetchReservations();
  }, [navigate]);

  // Récupérer les réservations
  const fetchReservations = async () => {
    try {
      setLoading(true);

      const response = await api.get("/reservations");

      setReservations(response.data.data || []);

    } catch (error) {
      console.error("Erreur réservations:", error);
    } finally {
      setLoading(false);
    }
  };

  // Voitures avec images pour le Background
  const backgroundCars = reservations
    .filter((reservation) => reservation.car?.image)
    .map((reservation) => reservation.car)
    .filter(
      (car, index, array) =>
        array.findIndex((item) => item.id === car.id) === index
    )
    .slice(0, 4);

  // Changer le Background chaque 2 secondes
  useEffect(() => {
    if (backgroundCars.length <= 1) return;

    const interval = setInterval(() => {
      setBackgroundIndex((prev) =>
        (prev + 1) % backgroundCars.length
      );
    }, 2000);

    return () => clearInterval(interval);
  }, [backgroundCars.length]);

  // Statistiques
  const pendingReservations = reservations.filter(
    (reservation) => reservation.status === "pending"
  ).length;

  const confirmedReservations = reservations.filter(
    (reservation) => reservation.status === "confirmed"
  ).length;

  // Statuts
  const getStatusLabel = (status) => {
    const statuses = {
      pending: "En attente",
      confirmed: "Confirmée",
      cancelled: "Annulée",
      completed: "Terminée"
    };

    return statuses[status] || status;
  };

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString("fr-FR");
  };

  // Déconnexion
  const logout = async () => {
    try {
      await api.post("/logout");
    } catch (error) {
      console.error("Erreur déconnexion:", error);
    }

    localStorage.removeItem("souss_token");
    localStorage.removeItem("souss_role");
    localStorage.removeItem("souss_user");

    navigate("/");
  };

  if (!user) {
    return (
      <div className="client-loading">
        Chargement de votre espace...
      </div>
    );
  }

  return (
    <main className="client-page">

      {/* HERO AVEC BACKGROUND SLIDESHOW */}
      <section className="client-hero">

        <div className="client-hero-background">

          {backgroundCars.map((car, index) => (
            <div
              key={car.id}
              className={`client-hero-bg-image ${
                index === backgroundIndex ? "active" : ""
              }`}
              style={{
                backgroundImage: `url("${imageUrl(car.image)}")`
              }}
            />
          ))}

        </div>

        <div className="client-hero-overlay"></div>

        <div className="client-hero-content">

          <span className="client-hero-label">
            ESPACE PERSONNEL SOUSS CARS
          </span>

          <h1>
            Bienvenue, <span>{user.name}</span>
          </h1>

          <p>
            Gérez vos informations personnelles et retrouvez
            toutes vos réservations au même endroit.
          </p>

          <button
            className="client-hero-btn"
            onClick={() => navigate("/cars")}
          >
            Découvrir nos voitures
            <FontAwesomeIcon icon={faArrowRight} />
          </button>

        </div>

      </section>

      {/* INFORMATIONS CLIENT */}
      <section className="client-info-section">

        <div className="client-section-heading">
          <span>MON PROFIL</span>
          <h2>Mes informations personnelles</h2>
          <p>Vos informations de compte SOUSS CARS.</p>
        </div>

       <div className="client-info-grid">
  <div className="client-info-item">
    <span>Nom complet</span>
    <h3>{user.name}</h3>
  </div>

  <div className="client-info-item">
    <span>Adresse email</span>
    <h3>{user.email}</h3>
  </div>
</div>

        <div className="client-profile-footer">

          <div className="client-profile-avatar">
            {user.name?.charAt(0).toUpperCase()}
          </div>

          <div>
            <h3>{user.name}</h3>
            <p>Client SOUSS CARS</p>
          </div>

          <button
            className="client-logout-btn"
            onClick={logout}
          >
            <FontAwesomeIcon icon={faSignOutAlt} />
            Déconnexion
          </button>

        </div>

      </section>

      {/* STATISTIQUES */}
      <section className="client-stats-section">

        <div className="client-section-heading">
          <span>TABLEAU DE BORD</span>
          <h2>Vue d'ensemble</h2>
        </div>

        <div className="client-stats-grid">

          <div className="client-stat-card">
            <div className="client-stat-icon">
              <FontAwesomeIcon icon={faCar} />
            </div>
            <div>
              <span>Total réservations</span>
              <h3>{reservations.length}</h3>
            </div>
          </div>

          <div className="client-stat-card">
            <div className="client-stat-icon pending-icon">
              <FontAwesomeIcon icon={faClock} />
            </div>
            <div>
              <span>En attente</span>
              <h3>{pendingReservations}</h3>
            </div>
          </div>

          <div className="client-stat-card">
            <div className="client-stat-icon confirmed-icon">
              <FontAwesomeIcon icon={faCheckCircle} />
            </div>
            <div>
              <span>Confirmées</span>
              <h3>{confirmedReservations}</h3>
            </div>
          </div>

        </div>

      </section>

      {/* MES RESERVATIONS */}
      <section className="client-reservations-section">

        <div className="client-section-heading">
          <span>MON ACTIVITÉ</span>
          <h2>Mes réservations</h2>
          <p>
            Retrouvez vos voitures et les détails de vos réservations.
          </p>
        </div>

        {loading ? (

          <div className="client-empty">
            Chargement des réservations...
          </div>

        ) : reservations.length === 0 ? (

          <div className="client-empty">

            <div className="empty-icon">
              <FontAwesomeIcon icon={faCalendarCheck} />
            </div>

            <h3>Aucune réservation pour le moment</h3>

            <p>
              Découvrez nos voitures et préparez votre prochain voyage.
            </p>

            <button onClick={() => navigate("/cars")}>
              Voir les voitures
            </button>

          </div>

        ) : (

          <div className="client-reservation-list">

            {reservations.map((reservation) => (

              <article
                className="client-reservation-card"
                key={reservation.id}
              >

                {/* IMAGE VOITURE */}
                <div className="reservation-car-image">

                  {reservation.car?.image ? (

                    <img
                      src={imageUrl(reservation.car.image)}
                      alt={reservation.car?.name || "Voiture réservée"}
                    />

                  ) : (

                    <div className="reservation-no-image">
                      <FontAwesomeIcon icon={faCar} />
                    </div>

                  )}

                </div>

                {/* INFORMATIONS */}
                <div className="reservation-main-info">

                  <h3>
                    {reservation.car?.name || "Voiture"}
                  </h3>

                  <p className="reservation-number">
                    <FontAwesomeIcon icon={faLocationDot} />
                    Réservation N° {reservation.id}
                  </p>

                  <div className="reservation-dates">

                    <span>
                      Départ : {formatDate(reservation.start_date)}
                    </span>

                    <span>
                      Retour : {formatDate(reservation.end_date)}
                    </span>

                  </div>

                </div>

                {/* PRIX */}
                <div className="reservation-price">
                  <span>Prix total</span>
                  <h3>
                    {reservation.total_price ?? "-"} DH
                  </h3>
                </div>

                {/* STATUS */}
                <div className="reservation-status-container">

                  <span
                    className={`reservation-status ${reservation.status}`}
                  >
                    {getStatusLabel(reservation.status)}
                  </span>

                </div>

              </article>

            ))}

          </div>

        )}

      </section>

      {/* CTA */}
      <section className="client-cta">

        <h2>Prêt pour votre prochain voyage ?</h2>

        <p>
          Découvrez notre sélection de voitures et choisissez
          celle qui vous convient.
        </p>

        <button onClick={() => navigate("/cars")}>
          Explorer nos voitures
          <FontAwesomeIcon icon={faArrowRight} />
        </button>

      </section>

    </main>
  );
}

export default ClientDashboard;