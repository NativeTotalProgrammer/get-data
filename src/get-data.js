class Weather {
  constructor() {
    this.weatherInformation = document.querySelector(".weather-information");
    this.weatherForm = document.querySelector(".weather-form");
    this.input = document.querySelector(".weather-input-class");

    this.addEvents();
  }

  addEvents() {
    this.weatherForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const query = this.input.value.trim();

      if (!query) return;

      this.data = await this.fetchData(query);

      this.renderData();

      this.input.value = "";
    });
  }

  createUrl(c) {
    const apiToken = "680067c015338f3e737e185f96bde00a";
    const base = "https://" + "api.openweathermap.org";
    const path = "/data/2.5/weather";

    return `${base}${path}?q=${encodeURIComponent(c)}&appid=${apiToken}`;
  }

  async fetchData(city) {
    try {
      const response = await fetch(this.createUrl(city));

      if (!response.ok) {
        const { status, statusText } = response;
        const { message } = await response.json().catch(() => ({}));

        throw new Error(`Error HTTP ${status}: ${message || statusText}`);
      }

      return await response.json();
    } catch (theError) {
      console.error("Cannot fetch data:", theError?.message ?? theError);
      return null;
    }
  }

  renderData() {
    this.weatherInformation.textContent =
      this.data?.weather?.[0]?.description ?? "Something went wrong";
  }
}

new Weather();
