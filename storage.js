export function saveCity(city) {
  localStorage.setItem("defaultCity", city);
}

export function loadCity() {
  return localStorage.getItem("defaultCity") || "London";
}
