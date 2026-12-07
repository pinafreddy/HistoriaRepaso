const RAW = new Array(
  "exam|1. Paisajes de America|Un territorio presenta suelos secos, escasas lluvias y plantas adaptadas a la falta de agua. Que clima predomina?|Suelo seco, lluvias escasas y cactus.|El clima desertico tiene lluvias muy escasas y poca vegetacion, como Atacama.|Templado|Desertico*|Frio|Tropical humedo",
  "exam|1. Paisajes de America|Que caracteristica permite reconocer un paisaje con alta concentracion de poblacion?|Las construcciones son pistas para comparar paisajes.|Los paisajes urbanos tienen numerosas viviendas y edificios.|Abundantes montanas|Extensos bosques|Numerosos edificios y viviendas*|Presencia de nieve",
  "exam|2. Recursos naturales|Cual de los siguientes recursos es renovable si se utiliza responsablemente?|Pueden regenerarse si se usan responsablemente.|Los peces, madera, plantas y agua son recursos renovables.|Petroleo|Cobre|Carbon|Peces*",
  "exam|2. Recursos naturales|En un mapa aparecen simbolos de trigo, maiz y cacao. A que grupo corresponden?|La simbologia explica que representa cada simbolo del mapa.|Trigo, maiz, papas, cacao y platanos son recursos agricolas.|Recursos agricolas*|Recursos minerales|Recursos forestales|Hidrocarburos",
  "exam|3. Relacion con el entorno|Una comunidad utiliza ropa ligera debido a las altas temperaturas. Que accion representa?|Ajustar la forma de vida a las condiciones del entorno.|Usar ropa abrigada o ligera segun el clima es adaptacion.|Transformacion del paisaje|Adaptacion al entorno*|Explotacion minera|Construccion agricola",
  "exam|3. Relacion con el entorno|Cual de estas acciones representa una transformacion del paisaje?|Modificar fisicamente el paisaje para satisfacer necesidades.|Construir puentes, caminos o tuneles transforma el paisaje.|Usar ropa impermeable|Consumir frutas locales|Construir un tunel en una montana*|Utilizar ropa abrigada",
  "exam|4. Civilizaciones precolombinas|Que sistema agricola permitio a los aztecas aprovechar las zonas lacustres?|Terrenos artificiales construidos en zonas poco profundas de los lagos.|Las chinampas eran islas artificiales de cultivo de los aztecas.|Terrazas de cultivo|Chinampas*|Invernaderos|Plantaciones forestales",
  "exam|4. Civilizaciones precolombinas|Por que los incas construyeron terrazas de cultivo?|Habitaban la cordillera de los Andes.|Los andenes o terrazas permitian cultivar en las laderas de las montanas.|Para navegar por los lagos|Para construir mercados|Para criar peces|Para aprovechar las laderas de las montanas*",
  "exam|4. Civilizaciones precolombinas|Una persona entrega maiz a cambio de una vasija de ceramica. Como se denomina esta actividad?|En los mercados mayas se intercambiaban productos.|El trueque es intercambiar directamente un producto por otro.|Votacion|Trueque*|Cultivo|Ceremonia",
  "exam|4. Civilizaciones precolombinas|Que caracteristica religiosa compartian mayas, aztecas e incas?|Chaac, Tlaloc, Inti y Pachamama son ejemplos.|Eran politeistas: creian en varios dioses vinculados a la naturaleza.|Creian en un unico dios|No realizaban actividades religiosas|Creian en varios dioses relacionados con la naturaleza*|Adoraban exactamente a los mismos dioses",
  "exam|5. Legado cultural|La conservacion de antiguos templos y piramides mayas corresponde a un legado de tipo:|Tikal en Guatemala conserva templos y piramides mayas.|Los templos y piramides son legado arquitectonico monumental.|Deportivo|Arquitectonico*|Industrial|Politico",
  "exam|5. Legado cultural|Una comunidad andina realiza una celebracion tradicional dedicada al Sol. Con que civilizacion se relaciona principalmente el Inti Raymi?|Se realiza actualmente en Cusco, Peru.|El Inti Raymi es una fiesta de origen inca dedicada al Sol (Inti).|Inca*|Maya|Azteca|Romana",
  "exam|6. Democracia en Chile|Cual de las siguientes acciones representa una practica democratica?|Democracia significa gobierno del pueblo.|Elegir representantes mediante votacion es participacion democratica.|Imponer una decision sin escuchar a otros.|Impedir que los companeros participen.|Elegir a un representante mediante una votacion.*|Seleccionar siempre a la misma persona.",
  "exam|6. Democracia en Chile|Que poder del Estado se encarga de discutir los proyectos de ley?|Congreso Nacional: Camara de Diputados y Senado.|El Poder Legislativo discute, aprueba o rechaza proyectos de ley.|Ejecutivo|Judicial|Municipal|Legislativo*",
  "exam|7. Derechos de los ninos|Una campana publica promueve controles medicos preventivos para los ninos. Que derecho protege?|El Estado protege este derecho con vacunacion y controles.|Recibir atencion medica y prevencion protege el derecho a la salud.|Derecho a la identidad|Derecho a la salud*|Derecho a la recreacion|Derecho a la educacion",
  "exam|7. Derechos de los ninos|Una escuela garantiza que todos los estudiantes puedan asistir a clases y aprender. Que derecho esta protegiendo?|Acceder a la escuela y al aprendizaje.|La escuela garantiza el derecho a la educacion.|Derecho a la educacion*|Derecho a la identidad|Derecho a la salud|Derecho a una familia",
  "exam|8. Participacion y convivencia|En una plaza existen residuos esparcidos por el suelo. Que accion ayudaria a solucionar el problema?|Debemos cuidar los espacios comunes.|Utilizar contenedores y organizar limpieza resuelve el problema.|Cerrar permanentemente la plaza.|Comprar mas juguetes.|Organizar una jornada de limpieza y utilizar contenedores.*|Evitar conversar sobre el problema",
  "exam|8. Participacion y convivencia|En una sala existen pocos materiales artisticos y todos desean utilizarlos. Cual es la mejor solucion?|Acuerdos y bien comun.|Organizar turnos permite compartir recursos limitados de forma justa.|Entregar todos los materiales a un estudiante.|Guardar los materiales.|Suspender las actividades artisticas.|Organizar turnos para compartirlos.*",
  "extra|Tema 1 - Climas de America|Que ejemplo de clima frio aparece en la guia, con bajas temperaturas, nieve y hielo?|Temperaturas bajas y vegetacion escasa.|Alaska es el ejemplo de clima frio en America.|Alaska*|America Central|Desierto de Atacama|Zona central de Chile",
  "extra|Tema 1 - Paisaje rural|Como se caracteriza principalmente un paisaje rural?|Generalmente concentra menos poblacion.|Tiene viviendas dispersas, campos y espacios naturales.|Numerosos edificios y calles|Viviendas dispersas, campos y espacios naturales*|Solo fabricas e industrias|Mucha contaminacion y trafico",
  "extra|Tema 2 - Recursos minerales|Cual de los siguientes grupos corresponde a recursos minerales no renovables?|Son limitados o tardan muchisimo en formarse.|Cobre, oro, plata, hierro y salitre son minerales.|Maiz, trigo y papas|Vacas y ovejas|Cobre, oro, plata y hierro*|Peces y mariscos",
  "extra|Tema 3 - Palafitos|Que son los palafitos del lago de Maracaibo en Venezuela?|Ejemplo de adaptacion al entorno geografico.|Son viviendas construidas sobre pilares elevadas sobre el agua.|Templos escalonados en montanas|Viviendas sobre pilares elevadas sobre el agua*|Islas flotantes para cultivar maiz|Tuneles cavados bajo el mar",
  "extra|Tema 4 - Dioses precolombinos|Como llamaban los incas a la diosa de la madre tierra?|Divinidades estudiadas en la guia.|En la cultura inca, Pachamama es la madre tierra e Inti el Sol.|Coatlicue|Yum Kax|Pachamama*|Chaac",
  "extra|Tema 5 - Legado azteca|En que lugar de Mexico se continua utilizando hoy el sistema azteca de chinampas?|Presencia actual del legado azteca.|En Xochimilco, Mexico, se siguen usando chinampas.|Tikal|Cusco|Xochimilco*|Atacama",
  "extra|Tema 6 - Poderes del Estado|Quien encabeza el Poder Ejecutivo y se encarga de gobernar y administrar el pais?|Autoridades del Estado de Chile.|El presidente o presidenta de la Republica encabeza el Poder Ejecutivo.|Los jueces y tribunales|El presidente o presidenta de la Republica*|Los diputados y senadores|Los alcaldes",
  "extra|Tema 6 - Conceptos politicos|Que concepto significa el bienestar que beneficia a toda la comunidad?|Conceptos fundamentales de la democracia.|El bien comun es el bienestar que beneficia a la comunidad.|Estado|Bien comun*|Legislativo|Simbologia",
  "extra|Tema 7 - Acciones del Estado|Que derecho busca proteger el Estado con los sellos de advertencia ALTO EN SODIO y campanas de alimentacion?|Acciones del Estado para la infancia.|Los sellos protegen el derecho a una vida saludable.|Derecho a la identidad|Derecho a una vida saludable*|Derecho a la recreacion|Derecho a la nacionalidad",
  "extra|Tema 7 - Derecho a la identidad|En que consiste el derecho a la identidad de los ninos y ninas?|Relacionado con tener cedula de identidad.|Consiste en tener un nombre y una nacionalidad.|Jugar y descansar|Tener nombre y nacionalidad*|Recibir vacunas|Asistir a la escuela",
  "extra|Tema 8 - Problemas comunitarios|Cual es el primer paso necesario para resolver un problema comunitario segun la guia?|Pasos: Reconocer -> Identificar -> Dialogar -> Acuerdos.|Primero hay que reconocer el problema y a quienes afecta.|Castigar a todos|Reconocer el problema*|Ignorar lo que pasa|Cerrar la escuela",
  "extra|Tema 8 - Convivencia escolar|Si un companero esta siendo excluido en el recreo, cual es la solucion adecuada?|Participacion ciudadana y convivencia.|Promover la participacion de todos resuelve la exclusion.|Dejarlo solo|Promover la participacion de todos*|Quitarle su colacion|No hablarle mas"
);

const DB = RAW.map(row => {
  const p = row.split("|");
  return {
    t: p.at(0),
    g: p.at(1),
    q: p.at(2),
    v: p.at(3),
    h: p.at(4),
    o: p.slice(5).map(opt => ({
      txt: opt.replace("*", ""),
      ok: opt.endsWith("*")
    }))
  };
});

let mode = "all", list = new Array(), idx = 0, ok = 0, bad = 0, stk = 0, sec = 0, tmr = null, lock = false, snd = true;
const MASC = new Array("Oli", "Zorro", "Puma", "Llama");
const KEYS = new Array("A", "B", "C", "D");
const COLS = new Array("#58CC02", "#1CB0F6", "#FFC800", "#FF4B4B", "#CE82FF");
const ac = new (window.AudioContext || window.webkitAudioContext)();

function beep(f, d, t, tp) {
  if (!snd) return;
  try {
    if (ac.state === "suspended") ac.resume();
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = tp || "triangle";
    o.frequency.setValueAtTime(f, ac.currentTime + t);
    g.gain.setValueAtTime(0.2, ac.currentTime + t);
    g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + t + d);
    o.connect(g); g.connect(ac.destination);
    o.start(ac.currentTime + t); o.stop(ac.currentTime + t + d + 0.02);
  } catch (e) {}
}

function shuf(a) {
  const c = a.slice();
  for (let i = c.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = c.at(i);
    c.splice(i, 1, c.at(j));
    c.splice(j, 1, tmp);
  }
  return c;
}

function fmt(s) {
  return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
}

function conf(n) {
  const cv = document.getElementById("confetti"), cx = cv.getContext("2d");
  cv.width = innerWidth; cv.height = innerHeight;
  const p = Array.from({ length: n }, (_, i) => ({
    x: Math.random() * cv.width, y: -20 - Math.random() * 100,
    c: COLS.at(i % 5), vy: 3 + Math.random() * 4, vx: -2 + Math.random() * 4
  }));
  let f = 0;
  function lp() {
    cx.clearRect(0, 0, cv.width, cv.height);
    p.forEach(k => { k.x += k.vx; k.y += k.vy; cx.fillStyle = k.c; cx.fillRect(k.x, k.y, 9, 9); });
    if (++f < 70) requestAnimationFrame(lp); else cx.clearRect(0, 0, cv.width, cv.height);
  }
  requestAnimationFrame(lp);
}

document.getElementById("snd").onclick = () => {
  snd = !snd;
  document.getElementById("snd").textContent = snd ? "Sonido" : "Mudo";
};

document.querySelectorAll(".mcard").forEach(b => b.onclick = () => {
  document.querySelectorAll(".mcard").forEach(x => x.classList.remove("on"));
  b.classList.add("on");
  mode = b.dataset.m;
});

function start() {
  const m = MASC.at(Math.floor(Math.random() * MASC.length));
  document.getElementById("m1").textContent = m;
  document.getElementById("m2").textContent = m;
  list = mode === "exam" ? DB.filter(x => x.t === "exam") : DB.slice();
  idx = 0; ok = 0; bad = 0; stk = 0; sec = 0; lock = false;
  document.getElementById("cok").textContent = 0;
  document.getElementById("cbad").textContent = 0;
  document.getElementById("stk").textContent = 0;
  document.getElementById("s-start").classList.add("hide");
  document.getElementById("s-end").classList.add("hide");
  document.getElementById("s-quiz").classList.remove("hide");
  clearInterval(tmr);
  document.getElementById("tim").textContent = "00:00";
  tmr = setInterval(() => { sec++; document.getElementById("tim").textContent = fmt(sec); }, 1000);
  render();
}

function render() {
  lock = false;
  const dr = document.getElementById("drw");
  dr.classList.remove("show", "ok", "bad");
  const q = list.at(idx), tot = list.length;
  document.getElementById("bar").style.width = (idx / tot * 100) + "%";
  document.getElementById("tag").textContent = q.g;
  document.getElementById("pos").textContent = (idx + 1) + "/" + tot;
  document.getElementById("qt").textContent = q.q;
  document.getElementById("vis").textContent = q.v || "";
  const box = document.getElementById("opts");
  box.innerHTML = "";
  shuf(q.o).forEach((op, i) => {
    const b = document.createElement("button");
    b.className = "opt";
    b.dataset.r = op.ok ? "1" : "0";
    b.innerHTML = '<span class="key">' + KEYS.at(i) + '</span><span>' + op.txt + '</span>';
    b.onclick = () => ans(b, op.ok, q);
    box.appendChild(b);
  });
}

function ans(btn, good, q) {
  if (lock) return;
  lock = true;
  document.querySelectorAll(".opt").forEach(b => b.disabled = true);
  const dr = document.getElementById("drw");
  if (good) {
    ok++; stk++;
    document.getElementById("cok").textContent = ok;
    document.getElementById("stk").textContent = stk;
    btn.classList.add("ok");
    beep(587, 0.2, 0); beep(880, 0.28, 0.1); conf(35);
    document.getElementById("dico").textContent = "OK";
    document.getElementById("dtit").textContent = "Excelente!";
    document.getElementById("dtip").textContent = stk >= 3 ? "Racha de " + stk + " seguidas!" : "Respuesta correcta!";
    dr.classList.add("ok", "show");
  } else {
    bad++; stk = 0;
    document.getElementById("cbad").textContent = bad;
    document.getElementById("stk").textContent = 0;
    btn.classList.add("bad");
    beep(200, 0.2, 0, "sawtooth"); beep(150, 0.25, 0.15, "sawtooth");
    document.querySelectorAll(".opt").forEach(b => { if (b.dataset.r === "1") b.classList.add("ok"); });
    document.getElementById("dico").textContent = "X";
    document.getElementById("dtit").textContent = "Casi! Mira la correcta";
    document.getElementById("dtip").textContent = q.h || "";
    dr.classList.add("bad", "show");
  }
  setTimeout(() => { if (++idx < list.length) render(); else end(); }, good ? 1450 : 2500);
}

function end() {
  clearInterval(tmr);
  document.getElementById("drw").classList.remove("show");
  document.getElementById("bar").style.width = "100%";
  document.getElementById("s-quiz").classList.add("hide");
  document.getElementById("s-end").classList.remove("hide");
  const tot = list.length, r = ok / tot;
  document.getElementById("fok").textContent = ok;
  document.getElementById("fbad").textContent = bad;
  document.getElementById("ftim").textContent = fmt(sec);
  document.getElementById("ffrac").textContent = ok + " buenas de " + tot;
  document.getElementById("strs").textContent = r >= 0.85 ? "3 ESTRELLAS" : (r >= 0.6 ? "2 ESTRELLAS" : "1 ESTRELLA");
  document.getElementById("etit").textContent = r >= 0.85 ? "EXPERTO EN LA GUIA!" : "Desafio Completado!";
  if (r >= 0.6) conf(90);
  beep(523, 0.2, 0); beep(659, 0.2, 0.12); beep(784, 0.2, 0.24); beep(1046, 0.35, 0.36);
}

document.getElementById("go").onclick = start;
document.getElementById("re").onclick = () => {
  document.getElementById("s-end").classList.add("hide");
  document.getElementById("s-start").classList.remove("hide");
};
