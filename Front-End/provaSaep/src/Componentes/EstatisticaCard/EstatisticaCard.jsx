import { TrendingUp, TrendingDown } from 'lucide-react';
import estilo from './EstatisticaCard.module.css';

export default function EstatisticaCard({ titulo, valor, icone: Icone, tendencia, tendenciaPositiva }) {
  return (
    <div className={estilo.cardContainer}>
      <div className={estilo.cardContent}>
        <div className={estilo.textSection}>
          <p className={estilo.titulo}>{titulo}</p>
          <p className={estilo.valor}>{valor}</p>

          <div className={estilo.trendRow}>
            {tendenciaPositiva ? (
              <TrendingUp className={estilo.trendIconUp} />
            ) : (
              <TrendingDown className={estilo.trendIconDown} />
            )}

            <span className={tendenciaPositiva ? estilo.trendUp : estilo.trendDown}>
              {tendencia}
            </span>

            <span className={estilo.trendLabel}>vs último mês</span>
          </div>
        </div>

        <div className={estilo.iconBox}>
          <Icone className={estilo.icon} />
        </div>
      </div>
    </div>
  );
}
