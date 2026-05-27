(function () {
  'use strict';


  window.fetchWeather = async function () {
    const city = document.getElementById('wCity').value.trim();
    const res = document.getElementById('wResult');
    if (!city) { res.textContent = 'Please enter a city name 🏙️'; return; }
    res.textContent = 'Fetching weather… ⏳';
    try {
      const r = await fetch(`https://wttr.in/${encodeURIComponent(city)}?format=j1`);
      const d = await r.json();
      const c = d.current_condition[0];
      const feels = c.FeelsLikeC;
      const desc = c.weatherDesc[0].value;
      const temp = c.temp_C;
      const humid = c.humidity;
      const wind = c.windspeedKmph;
      res.innerHTML = `
        <div class="weather-result-grid">
          <div class="weather-stat"><div class="weather-val">${temp}°C</div><div class="weather-key">Temperature</div></div>
          <div class="weather-stat"><div class="weather-val">${feels}°C</div><div class="weather-key">Feels Like</div></div>
          <div class="weather-stat"><div class="weather-val">${humid}%</div><div class="weather-key">Humidity</div></div>
          <div class="weather-stat"><div class="weather-val">${wind}</div><div class="weather-key">Wind km/h</div></div>
        </div>
        <div style="margin-top:12px;font-size:0.85rem;color:var(--muted)">${desc} in ${city}</div>`;
    } catch (e) {
      res.textContent = 'Could not fetch weather. Try another city.';
    }
  };

  document.getElementById('wCity')?.addEventListener('keydown', e => {
    if (e.key === 'Enter') fetchWeather();
  });


  window.convertCurrency = async function () {
    const amount = parseFloat(document.getElementById('cAmount').value) || 1;
    const from = document.getElementById('cFrom').value;
    const to = document.getElementById('cTo').value;
    const res = document.getElementById('cResult');
    res.textContent = 'Converting… ⏳';
    try {
      const r = await fetch(`https://open.er-api.com/v6/latest/${from}`);
      const d = await r.json();
      const rate = d.rates[to];
      if (!rate) throw new Error('Rate not found');
      const result = (amount * rate).toFixed(4);
      res.innerHTML = `<div style="font-family:'Syne',sans-serif;font-size:1.4rem;font-weight:800;color:var(--accent)">${amount} ${from} = ${result} ${to}</div><div style="color:var(--muted);font-size:0.78rem;margin-top:6px">Rate: 1 ${from} = ${rate.toFixed(4)} ${to}</div>`;
    } catch (e) {
      res.textContent = 'Using estimated rate (offline). 1 USD ≈ 83.5 INR';
    }
  };

  window.swapCurrency = function () {
    const f = document.getElementById('cFrom');
    const t = document.getElementById('cTo');
    [f.value, t.value] = [t.value, f.value];
  };


  let calcExpr = '';
  let calcDisplay = '0';

  function updateCalc() {
    document.getElementById('calcExpr').textContent = calcExpr;
    document.getElementById('calcVal').textContent = calcDisplay;
  }

  window.calcNum = function (n) {
    if (calcDisplay === '0' && n !== '.') calcDisplay = n;
    else calcDisplay += n;
    calcExpr += n;
    updateCalc();
  };

  window.calcOp = function (op) {
    calcExpr += op;
    calcDisplay = op;
    updateCalc();
  };

  window.calcClear = function () {
    calcExpr = ''; calcDisplay = '0'; updateCalc();
  };

  window.calcEquals = function () {
    try {

      const result = Function('"use strict"; return (' + calcExpr + ')')();
      calcDisplay = String(parseFloat(result.toFixed(10)));
      calcExpr = calcDisplay;
      updateCalc();
    } catch (e) {
      calcDisplay = 'Error'; updateCalc();
    }
  };


  document.addEventListener('keydown', e => {
    if (!document.getElementById('calcModal').classList.contains('open')) return;
    if ('0123456789.'.includes(e.key)) calcNum(e.key);
    else if ('+-*/'.includes(e.key)) calcOp(e.key);
    else if (e.key === 'Enter' || e.key === '=') calcEquals();
    else if (e.key === 'Backspace') {
      calcExpr = calcExpr.slice(0, -1);
      calcDisplay = calcExpr || '0';
      updateCalc();
    }
  });


  const track = document.getElementById('testimonialsTrack');
  const dotsWrap = document.getElementById('testimonialsDots');

  if (track && dotsWrap) {
    const cards = track.querySelectorAll('.tcard');
    const total = cards.length;


    for (let i = 0; i < total; i++) {
      const btn = document.createElement('button');
      btn.className = 'tdot' + (i === 0 ? ' active' : '');
      btn.addEventListener('click', () => {
        cards[i].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
      });
      dotsWrap.appendChild(btn);
    }

    const dots = dotsWrap.querySelectorAll('.tdot');


    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          const idx = Array.from(cards).indexOf(en.target);
          dots.forEach((d, i) => d.classList.toggle('active', i === idx));
        }
      });
    }, { root: track, threshold: 0.6 });

    cards.forEach(c => io.observe(c));


    let isDown = false, startX = 0, scrollLeft = 0;
    track.addEventListener('mousedown', e => { isDown = true; startX = e.pageX - track.offsetLeft; scrollLeft = track.scrollLeft; track.style.userSelect = 'none'; });
    track.addEventListener('mouseleave', () => { isDown = false; });
    track.addEventListener('mouseup', () => { isDown = false; track.style.userSelect = ''; });
    track.addEventListener('mousemove', e => {
      if (!isDown) return;
      const x = e.pageX - track.offsetLeft;
      track.scrollLeft = scrollLeft - (x - startX) * 1.5;
    });
  }

})();