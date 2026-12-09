// rest parameter : Spread syntax
// Generics < Union Type>
export function cx(...classes: Array<string | false | null | undefined>){
    return classes.filter(Boolean).join(" ")
    // .A .B {}
    // filter((c)=> Boolean(c))
}