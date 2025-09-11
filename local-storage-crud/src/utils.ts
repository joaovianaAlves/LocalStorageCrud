export function addToLocalStorage(key: string, value: unknown) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        console.log(`Saved ${key}: ${JSON.stringify(value)}`);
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

export function clearAllLocalStorage() {
    localStorage.clear();
    console.log("Local storage cleared")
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
    const valuesStored: { key: string; idade?: string | number; peso?: string | number }[] = []
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i)!;
        const rawValue = localStorage.getItem(key);
        if (rawValue !== null) {
            try {
                const parsed = JSON.parse(rawValue)
                valuesStored.push({ key, ...parsed });
            } catch(error) {
                console.log(error)
            }
        }
    }
    return valuesStored;
}