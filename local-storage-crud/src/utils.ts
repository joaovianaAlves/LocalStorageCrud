export function addToLocalStorage(key: string, value: string) {
    try {
        localStorage.setItem(key, value);
        console.log(`Saved ${key}: ${value}` )
    } catch (error){
        console.log(error);
    }
}

export function removeFromLocalStorage(key: string) {
    try {
        localStorage.removeItem(key);
    } catch (error){
        console.log(error);
    }
}

export function getFromLocalStorage(key: string) {
    try {
        let item = localStorage.getItem(key);
        return item ? JSON.parse(item) : undefined
    } catch (error) {
        console.log(error)
    }
}

export function getAllFromLocalStorage() {
    let valuesStored = Object.keys(localStorage).map((key) => [key, localStorage.getItem(key)] as [string, string]).filter(([, value]) => value !== null);
    console.log(valuesStored)
    return valuesStored;
}
