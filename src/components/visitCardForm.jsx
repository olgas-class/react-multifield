import { useState } from "react";

const initialFormData = {
  name: "",
  lastname: "",
  company: "",
  role: "",
  email: "",
  phone: "",
  image: "",
  province: "",
  level: "junior",
  privacy: false,
};

export default function visitCardForm() {
  const [formData, setFormData] = useState(initialFormData);

  function updateFormData(event) {
    console.log(event);
    const key = event.target.name;
    // Se il tipo del input è checkbox, allora aggiorno in base al checked
    // In tutti altri casi aggiorno in base al value
    const newObject = {
      ...formData,
      [key]:
        event.target.type === "checkbox"
          ? event.target.checked
          : event.target.value,
    };
    setFormData(newObject);
  }

  return (
    <>
      <div className="container py-5">
        <div className="row">
          <div className="col-12 col-8 mb-5">
            <form className="row">
              <div className="col-6 mb-2">
                <label htmlFor="name">Nome</label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  className="form-control"
                  value={formData.name}
                  onChange={updateFormData}
                />
              </div>
              <div className="col-6 mb-2">
                <label htmlFor="lastname">Cognome</label>
                <input
                  id="lastname"
                  type="text"
                  name="lastname"
                  className="form-control"
                  value={formData.lastname}
                  onChange={updateFormData}
                />
              </div>
              <div className="col-6 mb-2">
                <label htmlFor="company">Azienda</label>
                <input
                  id="company"
                  type="text"
                  name="company"
                  className="form-control"
                  value={formData.company}
                  onChange={updateFormData}
                />
              </div>
              <div className="col-6 mb-2">
                <label htmlFor="role">Ruolo</label>
                <input
                  id="role"
                  type="text"
                  name="role"
                  className="form-control"
                  value={formData.role}
                  onChange={updateFormData}
                />
              </div>
              <div className="col-6 mb-2">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  className="form-control"
                  value={formData.email}
                  onChange={updateFormData}
                />
              </div>
              <div className="col-6 mb-2">
                <label htmlFor="phone">Telefono</label>
                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  className="form-control"
                  value={formData.phone}
                  onChange={updateFormData}
                />
              </div>
              <div className="col-12">
                <label htmlFor="image">Immagine</label>
                <input
                  id="image"
                  type="text"
                  name="image"
                  className="form-control"
                  value={formData.image}
                  onChange={updateFormData}
                />
              </div>

              <div className="col-6 mb-2">
                <label htmlFor="province">Provincia</label>
                <select
                  name="province"
                  id="province"
                  value={formData.province}
                  onChange={updateFormData}
                >
                  <option value="AG">Agrigento</option>
                  <option value="LO">Lobardia</option>
                  <option value="PR">Parma</option>
                  <option value="CS">Cosenza</option>
                </select>
              </div>

              <div className="col-12">
                <input
                  type="radio"
                  name="level"
                  id="junior"
                  value="junior"
                  checked={formData.level === "junior"}
                  onChange={updateFormData}
                />
                <label htmlFor="junior">Junior</label>

                <input
                  type="radio"
                  name="level"
                  id="middle"
                  value="middle"
                  checked={formData.level === "middle"}
                  onChange={updateFormData}
                />
                <label htmlFor="middle">Middle</label>

                <input
                  type="radio"
                  name="level"
                  id="senior"
                  value="senior"
                  checked={formData.level === "senior"}
                  onChange={updateFormData}
                />
                <label htmlFor="senior">Senior</label>
              </div>
              <div>
                <input
                  type="checkbox"
                  name="privacy"
                  id="privacy"
                  checked={formData.privacy}
                  onChange={updateFormData}
                />
                <label htmlFor="privacy">
                  Acconsento al trattamento dei miei dati personali
                </label>
              </div>
            </form>
          </div>
          <div className="col-12 col-4">
            <div className="card">
              <div className="card-header">{formData.company}</div>
              <div className="card-body">
                {formData.image !== "" && (
                  <img src={formData.image} className="img-fluid" alt="" />
                )}
                <h4>
                  {formData.name} {formData.lastname}
                </h4>
                <div>{formData.role}</div>
                <div>Telefono: {formData.phone}</div>
                <div>Email: {formData.email}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
