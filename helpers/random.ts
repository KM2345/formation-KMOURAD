//Retourne un nom unique, ex : "Client - 123456789"
export function uniqueName(prefix: string): string {
    return prefix + ' - ' + Date.now();

}
export function uniqueLastName(prefix: string): string {
    return prefix + ' - ' + Date.now();
}
//console.log(uniqueName('Client'));
//console.log(uniqueLastName('Client'));


//retourne un code postale à chiffres, ex 75005
export function randomPostalCode(): string {
    const number = Math.floor(10000 + Math.random() * 90000); // Génère un nombre aléatoire entre 10000 et 99999
    return number.toString();
}
//console.log(randomPostalCode());
