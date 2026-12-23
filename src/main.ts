import './style.css';
import { Game } from './game';
import { save } from './weapons';
import { codeFrom } from './net';

const host = document.getElementById('game')!;
try {
  const game = new Game(host);
  // link o QR ricevuto da un amico
  const code = codeFrom(location.search);
  if (code) game.ui.coopLink(code);
  if (import.meta.env.DEV) Object.assign(window, { game, sv: save });
} catch (e) {
  console.error(e);
  document.getElementById('ui')!.innerHTML =
    '<div class="fatal"><h1>Leonese War</h1><p>Il gioco non può partire: questo browser non ha WebGL 2 attivo. Aggiorna Chrome, Edge o Firefox e controlla che l\'accelerazione hardware sia accesa.</p></div>';
}
