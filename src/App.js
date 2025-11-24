import 'bootstrap/dist/css/bootstrap.css';
import './App.css';
import {useState} from "react";

function App() {
    const [tytulFilmu, setTytulFilmu] = useState();
    const [rodzajFilmu, setRodzajFilmu] = useState();

    const handleSubmit = (event) => {
        event.preventDefault()
        console.log(`tytuł: ${tytulFilmu}; rodzaj: ${rodzajFilmu}`)
    }

  return (
    <div className="App">
        <h1 className="mb-3">Formularz filmu</h1>
        <form onSubmit={handleSubmit}>
            <div className="mb-3">
                <label htmlFor="tytulFilmu" className="form-label">Tytuł filmu</label>
                <input type="text" id="tytulFilmu" className="form-control"
                       value={tytulFilmu} onChange={(e) => setTytulFilmu(e.target.value)} />
            </div>
            <div className="mb-3">
                <label htmlFor="rodzajFilmu" className="form-label">Rodzaj</label>
                <select id="rodzajFilmu" className="form-select"
                        value={rodzajFilmu} onChange={(e) => setRodzajFilmu(e.target.value)}>
                    <option value="1">Komedia</option>
                    <option value="2">Obyczajowy</option>
                    <option value="3">Sensacyjny</option>
                    <option value="4">Horror</option>
                </select>
            </div>
            <button type="submit" className="btn btn-primary">Dodaj</button>
        </form>
    </div>
  );
}

export default App;
