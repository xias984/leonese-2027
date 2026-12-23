import './style.css';
import { Game } from './game';

const host = document.getElementById('game')!;
try {
  const game = new Game(host);
  if (import.meta.env.DEV) (window as unknown as { game: Game }).game = game;
} catch (e) {
  console.error(e);
  document.getElementById('ui')!.innerHTML =
    '<div class="fatal"><h1>LEONESE 2027</h1><p>Il gioco non può partire: questo browser non ha WebGL 2 attivo. Aggiorna Chrome, Edge o Firefox e controlla che l\'accelerazione hardware sia accesa.</p></div>';
}
