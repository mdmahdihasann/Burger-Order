export default function GetImage(name){
    return new URL(`../assets/Images/${name}`, import.meta.url ).href
}