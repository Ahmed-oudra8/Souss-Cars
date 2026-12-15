import { useEffect, useState, useRef } from "react";
import api from "../services/api";
import "./AdminCars.css";

const emptyForm = {
  name: "",
  category: "Citadine",
  description: "",
  price_per_day: "",
  seats: 5,
  transmission: "Manuelle",
  fuel: "Diesel",
  is_available: true,
};

function AdminCars() {
  const [cars, setCars] = useState([]);
  const [form, setForm] = useState(emptyForm);

  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const formSectionRef = useRef(null);

  // URL des images compatible PC et téléphone
  const imageUrl = (path) => {
    if (!path) return "";

    if (path.startsWith("http")) {
      return path;
    }

    const apiOrigin = api.defaults.baseURL.replace(/\/api\/?$/, "");

    return `${apiOrigin}/storage/${path}`;
  };

  // Charger les voitures
  const fetchCars = async () => {
    try {
      setLoading(true);

      const response = await api.get("/cars");

      setCars(response.data.data || []);
    } catch (err) {
      console.error(err);
      setError("Impossible de charger les voitures.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCars();
  }, []);

  // Modifier les champs
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Choisir une image
  const handleImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setError("");

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("Veuillez choisir une image JPG, PNG ou WEBP.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("L'image ne doit pas dépasser 5 Mo.");
      e.target.value = "";
      return;
    }

    if (imagePreview.startsWith("blob:")) {
      URL.revokeObjectURL(imagePreview);
    }

    setImage(file);
    setImagePreview(URL.createObjectURL(file));
  };

  // Réinitialiser le formulaire
  const resetForm = () => {
    if (imagePreview.startsWith("blob:")) {
      URL.revokeObjectURL(imagePreview);
    }

    setForm(emptyForm);
    setImage(null);
    setImagePreview("");
    setEditingId(null);
    setMessage("");
    setError("");

    const input = document.getElementById("car-image");

    if (input) {
      input.value = "";
    }
  };

  // Ajouter ou modifier une voiture
  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");
    setSaving(true);

    try {
      const formData = new FormData();

      Object.entries(form).forEach(([key, value]) => {
        if (key === "is_available") {
          formData.append(key, value ? "1" : "0");
        } else {
          formData.append(key, String(value ?? ""));
        }
      });

      if (image instanceof File) {
        formData.append("image", image, image.name);
      }

      if (editingId) {
        await api.post(`/admin/cars/${editingId}`, formData);
        setMessage("Voiture modifiée avec succès !");
      } else {
        await api.post("/admin/cars", formData);
        setMessage("Voiture ajoutée avec succès !");
      }

      if (imagePreview.startsWith("blob:")) {
        URL.revokeObjectURL(imagePreview);
      }

      setForm(emptyForm);
      setImage(null);
      setImagePreview("");
      setEditingId(null);

      const input = document.getElementById("car-image");

      if (input) {
        input.value = "";
      }

      await fetchCars();

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

    } catch (err) {
      console.error("Erreur enregistrement :", err);

      const validationErrors = err.response?.data?.errors;

      if (validationErrors) {
        setError(
          Object.values(validationErrors).flat().join(" ")
        );
      } else {
        setError(
          err.response?.data?.message ||
          "Une erreur est survenue."
        );
      }
    } finally {
      setSaving(false);
    }
  };

  // Préparer la modification
  const handleEdit = (car) => {
    if (imagePreview.startsWith("blob:")) {
      URL.revokeObjectURL(imagePreview);
    }

    setEditingId(car.id);

    setForm({
      name: car.name || "",
      category: car.category || "Citadine",
      description: car.description || "",
      price_per_day: car.price_per_day || "",
      seats: car.seats || 5,
      transmission: car.transmission || "Manuelle",
      fuel: car.fuel || "Diesel",
      is_available:
        car.is_available === true ||
        car.is_available === 1 ||
        car.is_available === "1",
    });

    setImage(null);
    setImagePreview(
      car.image ? imageUrl(car.image) : ""
    );

    setMessage("");
    setError("");

    const input = document.getElementById("car-image");

    if (input) {
      input.value = "";
    }

    // Remonter automatiquement vers le formulaire
    setTimeout(() => {
      formSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  // Supprimer une voiture
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Voulez-vous vraiment supprimer cette voiture ?"
    );

    if (!confirmed) return;

    try {
      await api.delete(`/admin/cars/${id}`);

      setMessage("Voiture supprimée avec succès !");

      if (editingId === id) {
        resetForm();
      }

      await fetchCars();

    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
        "Impossible de supprimer cette voiture."
      );
    }
  };

  return (
    <main className="admin-page">

      {/* HEADER */}
      <div className="admin-header">
        <span>SOUSS CARS</span>

        <h1>Administration des voitures</h1>

        <p>
          Gérez votre flotte de véhicules facilement.
        </p>
      </div>

      <div className="admin-container">

        {/* FORMULAIRE */}
        <section
          className="admin-form-section"
          ref={formSectionRef}
        >

          <h2>
            {editingId
              ? "Modifier une voiture"
              : "Ajouter une voiture"}
          </h2>

          {message && (
            <div className="admin-success">
              {message}
            </div>
          )}

          {error && (
            <div className="admin-error">
              {error}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="admin-form"
          >

            <div className="admin-fields">

              {/* Nom */}
              <div className="admin-field">
                <label>Nom de la voiture</label>

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Ex: Dacia Logan"
                  required
                />
              </div>

              {/* Catégorie */}
              <div className="admin-field">
                <label>Catégorie</label>

                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                >
                  <option>Citadine</option>
                  <option>Économique</option>
                  <option>Berline</option>
                  <option>Familiale</option>
                  <option>SUV</option>
                  <option>Utilitaire</option>
                </select>
              </div>

              {/* Prix */}
              <div className="admin-field">
                <label>Prix par jour (DH)</label>

                <input
                  type="number"
                  name="price_per_day"
                  value={form.price_per_day}
                  onChange={handleChange}
                  min="0"
                  required
                />
              </div>

              {/* Places */}
              <div className="admin-field">
                <label>Nombre de places</label>

                <input
                  type="number"
                  name="seats"
                  value={form.seats}
                  onChange={handleChange}
                  min="1"
                  required
                />
              </div>

              {/* Transmission */}
              <div className="admin-field">
                <label>Transmission</label>

                <select
                  name="transmission"
                  value={form.transmission}
                  onChange={handleChange}
                >
                  <option>Manuelle</option>
                  <option>Automatique</option>
                </select>
              </div>

              {/* Carburant */}
              <div className="admin-field">
                <label>Carburant</label>

                <select
                  name="fuel"
                  value={form.fuel}
                  onChange={handleChange}
                >
                  <option>Diesel</option>
                  <option>Essence</option>
                  <option>Hybride</option>
                  <option>Électrique</option>
                </select>
              </div>

            </div>

            {/* Description */}
            <div className="admin-field">
              <label>Description</label>

              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows="3"
                placeholder="Description de la voiture..."
              />
            </div>

            {/* IMAGE */}
            <div className="admin-field">

              <label>Photo de la voiture</label>

              <input
                id="car-image"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImage}
              />

              <small>
                Formats JPG, PNG ou WEBP — maximum 5 Mo.
                {editingId && !image &&
                  " Laissez vide pour conserver l'image actuelle."}
              </small>

              {imagePreview && (
                <div className="admin-image-preview">

                  <span>
                    {editingId && !image
                      ? "Photo actuelle"
                      : "Aperçu de la photo"}
                  </span>

                  <img
                    src={imagePreview}
                    alt="Voiture"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />

                </div>
              )}

            </div>

            {/* Disponibilité */}
            <label className="admin-checkbox">

              <input
                type="checkbox"
                name="is_available"
                checked={form.is_available}
                onChange={handleChange}
              />

              Voiture disponible

            </label>

            {/* BOUTONS */}
            <div className="admin-buttons">

              <button
                type="submit"
                className="admin-submit"
                disabled={saving}
              >
                {saving
                  ? "Enregistrement..."
                  : editingId
                    ? "Enregistrer les modifications"
                    : "Ajouter la voiture"}
              </button>

              {editingId && (
                <button
                  type="button"
                  className="admin-cancel"
                  onClick={resetForm}
                >
                  Annuler
                </button>
              )}

            </div>

          </form>

        </section>

        {/* LISTE DES VOITURES */}
        <section className="admin-list-section">

          <div className="admin-list-header">

            <div>
              <span className="cars-subtitle">
                NOTRE FLOTTE
              </span>

              <h2>Nos voitures</h2>

              <p>
                Découvrez et gérez tous vos véhicules.
              </p>
            </div>

            <span className="cars-count">
              {cars.length} voitures
            </span>

          </div>

          {loading ? (

            <p className="admin-empty">
              Chargement des voitures...
            </p>

          ) : cars.length === 0 ? (

            <p className="admin-empty">
              Aucune voiture enregistrée.
            </p>

          ) : (

            <div className="cars-grid">

              {cars.map((car) => (

                <article
                  className="car-admin-card"
                  key={car.id}
                >

                  <div className="car-admin-image">

                    {car.image ? (

                      <img
                        src={imageUrl(car.image)}
                        alt={car.name}
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />

                    ) : (

                      <div className="car-placeholder">
                        Image indisponible
                      </div>

                    )}

                    <span className="car-category">
                      {car.category}
                    </span>

                    <span
                      className={`car-status ${
                        car.is_available
                          ? "available"
                          : "unavailable"
                      }`}
                    >
                      {car.is_available
                        ? "Disponible"
                        : "Indisponible"}
                    </span>

                  </div>

                  <div className="car-admin-content">

                    <h3>{car.name}</h3>

                    <div className="car-admin-details">
                      <span>{car.seats} Places</span>
                      <span>{car.transmission}</span>
                      <span>{car.fuel}</span>
                    </div>

                    <div className="car-admin-price">
                      <strong>
                        {Number(car.price_per_day).toFixed(0)} DH
                      </strong>

                      <span>/ jour</span>
                    </div>

                    <div className="car-admin-actions">

                      <button
                        type="button"
                        className="car-edit-btn"
                        onClick={() => handleEdit(car)}
                      >
                        Modifier
                      </button>

                      <button
                        type="button"
                        className="car-delete-btn"
                        onClick={() => handleDelete(car.id)}
                      >
                        Supprimer
                      </button>

                    </div>

                  </div>

                </article>

              ))}

            </div>

          )}

        </section>

      </div>

    </main>
  );
}

export default AdminCars;