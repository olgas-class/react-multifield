import { useState } from "react";
import "./App.css";

const initialFormData = {
  userName: "",
  linguaggio: "HTML",
  priorita: "bassa",
  aggiornamenti: true,
  messaggio: "",
};

function App() {
  const [formData, setFormData] = useState(initialFormData);
  const [tickets, setTickets] = useState([]);

  function updateFormData(event) {
    const key = event.target.name;
    const inputType = event.target.type;
    const newObject = {
      ...formData,
      [key]:
        inputType === "checkbox" ? event.target.checked : event.target.value,
    };
    setFormData(newObject);
  }

  function aggiungiTicket(event) {
    event.preventDefault();
    setTickets((current) => [...current, formData]);
    setFormData(initialFormData);
  }

  return (
    <>
      <div className="container">
        <h2>Richiesta nuovo ticket</h2>
        <div className="row justify-content-between">
          <div className="col-8">
            <form onSubmit={aggiungiTicket} action="">
              {/* Nome */}
              <input
                name="userName"
                id="name"
                type="text"
                className="form-control"
                value={formData.name}
                onChange={updateFormData}
              />
              {/* Linguaggio di programmazione - select */}
              <select
                name="linguaggio"
                id=""
                onChange={updateFormData}
                value={formData.linguaggio}
              >
                <option value="HTML">HTML</option>
                <option value="REACT">REACT</option>
                <option value="JAVA">JAVA</option>
                <option value="BOOTSTRAP">BOOTSTRAP</option>
              </select>
              {/* Livello di urgenza: bassa media o alta */}
              <div>
                <input
                  type="radio"
                  name="priorita"
                  id="bassa"
                  value="bassa"
                  checked={formData.priorita === "bassa"}
                  onChange={updateFormData}
                />
                <label htmlFor="bassa">Bassa</label>

                <input
                  type="radio"
                  name="priorita"
                  id="media"
                  value="media"
                  checked={formData.priorita === "media"}
                  onChange={updateFormData}
                />
                <label htmlFor="media">Media</label>

                <input
                  type="radio"
                  name="priorita"
                  id="alta"
                  value="alta"
                  checked={formData.priorita === "alta"}
                  onChange={updateFormData}
                />
                <label htmlFor="alta">Alta</label>
              </div>
              {/* Aggiornamenti - checkbox */}
              <div>
                <input
                  type="checkbox"
                  name="aggiornamenti"
                  id="aggiornamenti"
                  checked={formData.aggiornamenti}
                  onChange={updateFormData}
                />
                <label htmlFor="aggiornamenti">Ricevere aggiornamenti</label>
              </div>
              {/* Descrizione - textarea */}{" "}
              <div>
                <label htmlFor="messaggio">Messaggio</label>
                <textarea
                  name="messaggio"
                  id="messaggio"
                  value={formData.messaggio}
                  onChange={updateFormData}
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary">
                Invia
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
