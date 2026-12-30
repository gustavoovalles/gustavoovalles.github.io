# Simulador de vientos

Simulador de viento en tiempo real sobre plantas de arquitectura. Fase 1 de 4.

- `index.html`: el simulador completo en un solo archivo. Se abre en cualquier navegador.
- `Fases del simulador de vientos.pdf`: qué trae cada fase.
- `pruebas/motor.js`: prueba del motor (`node pruebas/motor.js`).

## Qué hace la Fase 1
- Paredes rectas, en cuadro, curvas y a mano alzada, con altura y grosor.
- Puertas, ventanas y ventanas altas. El borrador abre vanos y luego se les da altura.
- Barra de altura de corte: solo se abren las aperturas que están a esa altura.
- Viento manual: dirección, velocidad, temperatura y humedad.
- Tres vistas: velocidad, temperatura y humedad. Mide cuánto aire de la casa se renueva.
- Guardar y abrir proyectos, sacar imagen, metros o pies.

## Cómo está hecho
El motor (`<script id="motor">`) es un Lattice Boltzmann D2Q9 con turbulencia de Smagorinsky en una malla de 300 × 200.
La app (`<script id="app">`) dibuja, convierte paredes en malla y escala los resultados al viento elegido.

Es un cálculo en 2D a la altura del corte: sirve para comparar ideas, no reemplaza un estudio de ingeniería.
