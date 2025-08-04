import './Knygynas.css';

const Knyga = ({ knyga }) => {
  let kainosKomentaras = '';

  if (knyga.kaina > 30) {
    kainosKomentaras = 'knyga brangi';
  } else if (knyga.kaina >= 10 && knyga.kaina <= 30) {
    kainosKomentaras = 'knyga kainuoja vidutiniškai';
  } else {
    kainosKomentaras = 'knyga pigi';
  }
  
  return (
    <div className='knyga-box'>
      <h3>{knyga.pavadinimas}</h3>
      <p>Autorius: {knyga.autorius}</p>
      <p>Kaina: {knyga.kaina} €</p>
      <p>{kainosKomentaras}</p>
    </div>
  );
};

export default Knyga