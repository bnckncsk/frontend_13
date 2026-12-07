import { useState } from "react";
import { felvesz, listaz } from "../data";

export default function UjAuto({ setAutok }) {

    const aktualisEv = new Date().getFullYear();

    const [values, setValues] = useState({
        rendszam: "",
        evjarat: "",
        fogyasztas: ""
    });
    const [errors, setErrors] = useState({});
    const [isSubmitted, setIsSubmitted] = useState(false);

    function validateForm(values) {
        const errors = {};

        const rendszamRegex = /^[A-Z]{3,4}-[0-9]{3}$/;

        if (!values.rendszam.trim()) {
            errors.rendszam = "Rendszám megadása kötelező!";
        } else if (!rendszamRegex.test(values.rendszam.trim())) {
            errors.rendszam = "Hibás rendszám! Formátum: ABC-123 vagy ABCD-123";
        }

        const evjarat = Number(values.evjarat);

        if (values.evjarat === "") {
            errors.evjarat = "Évjárat megadása kötelező!";
        } else if (evjarat < 1960 || evjarat > aktualisEv) {
            errors.evjarat = `Az évjárat 1960 és ${aktualisEv} között lehet!`;
        }

        const fogyasztas = Number(values.fogyasztas);

        if (values.fogyasztas === "") {
            errors.fogyasztas = "Fogyasztás megadása kötelező!";
        } else if (fogyasztas < 2.0 || fogyasztas > 30.0) {
            errors.fogyasztas = "A fogyasztás 2.0 és 30.0 liter között lehet!";
        }

        return errors;
    }

    function handleChange(e) {
        const { name, value } = e.target;

        setValues(prev => ({
            ...prev,
            [name]: value
        }));

        setIsSubmitted(false);
    }

    async function handleSubmit(e) {
        e.preventDefault();

        const validationErrors = validateForm(values);
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length > 0) {
            setIsSubmitted(false);
            return;
        }

        const inputAuto = {
            rendszam: values.rendszam.trim(),
            evjarat: Number(values.evjarat),
            fogyasztas: Number(values.fogyasztas)
        };

        try {
            await felvesz(inputAuto);
            setAutok(await listaz());

            setValues({
                rendszam: "",
                evjarat: "",
                fogyasztas: ""
            });

            setErrors({});
            setIsSubmitted(true);

        } catch (err) {
            console.error(err.message);
        }
    }
    
    return (
        <form onSubmit={handleSubmit} noValidate>
            <div>
                <label htmlFor="rendszam">Rendszám:</label>
                <input
                    type="text"
                    id="rendszam"
                    name="rendszam"
                    value={values.rendszam}
                    onChange={handleChange}
                    placeholder="ABC-123"
                    aria-invalid={Boolean(errors.rendszam)}
                />

                {errors.rendszam && (<p style={{ color: "red" }} role="alert">{errors.rendszam}</p>)}
            </div>

            <div>
                <label htmlFor="evjarat">Évjárat:</label>
                <input
                    type="number"
                    id="evjarat"
                    name="evjarat"
                    min="1960"
                    max={aktualisEv}
                    value={values.evjarat}
                    onChange={handleChange}
                    placeholder="2025"
                    aria-invalid={Boolean(errors.evjarat)}
                />

                {errors.evjarat && (<p style={{ color: "red" }} role="alert">{errors.evjarat}</p>)}
            </div>

            <div>
                <label htmlFor="fogyasztas">Fogyasztás:</label>
                <input
                    type="number"
                    id="fogyasztas"
                    name="fogyasztas"
                    min="2"
                    max="30"
                    step="0.1"
                    value={values.fogyasztas}
                    onChange={handleChange}
                    placeholder="5.6"
                    aria-invalid={Boolean(errors.fogyasztas)}
                />

                {errors.fogyasztas && (<p style={{ color: "red" }} role="alert">{errors.fogyasztas}</p>)}
            </div>

            <button type="submit">Mentés</button>

            {isSubmitted && (<p style={{ color: "green" }}>Sikeres adatbeküldés!</p>)}
        </form>
    );
}