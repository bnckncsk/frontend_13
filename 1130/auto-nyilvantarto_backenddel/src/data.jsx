const API_URL = 'http://localhost:3000';

export async function listaz() {
    const response = await fetch(`${API_URL}/autok`);
    if (!response.ok) throw new Error('Nem sikerült lekérni az autókat');

    const resData = await response.json();
    return resData.autokData;
}

export async function felvesz(ujAuto) {
    const response = await fetch(`${API_URL}/uj-auto`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(ujAuto),
    });
    if (!response.ok) throw new Error('Nem sikerült menteni az autót');

    return response.json();
}

export async function torol(id) {
    const response = await fetch(`${API_URL}/autok/${id}`, {
        method: 'DELETE',
    });
    if (!response.ok) throw new Error('Nem sikerült törölni az autót');
}
