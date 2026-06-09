function transform(translations) {
let result = {};

for (let lang in translations) {
for (let key in translations[lang]) {

if (!result[key]) {
result[key] = {};
}

result[key][lang] = translations[lang][key];
}
}

return result;
}

const input = {
en: { hello: "Hello", bye: "Goodbye" },
fr: { hello: "Bonjour", bye: "Au revoir" },
es: { hello: "Hola" }
};
console.log(transform(input))