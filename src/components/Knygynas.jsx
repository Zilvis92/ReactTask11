import Knyga from "./Knyga";
import './Knygynas.css';

const Knygynas = () => {
  const knyga1 = {
    pavadinimas: 'React for Beginners',
    autorius: 'John Doe',
    kaina: 25
  };

  const knyga2 = {
    pavadinimas: 'Advanced React',
    autorius: 'Jane Smith',
    kaina: 35
  };

  const knyga3 = {
    pavadinimas: 'React Hooks Explained',
    autorius: 'Alice Johnson',
    kaina: 15
  };

  const knyga4 = {
    pavadinimas: 'State Management with Redux',
    autorius: 'Bob Brown',
    kaina: 8
  };

  return (
    <div className="knygynas-wrapper">
      <Knyga knyga={knyga1} />
      <Knyga knyga={knyga2} />
      <Knyga knyga={knyga3} />
      <Knyga knyga={knyga4} />
    </div>
  );
};

export default Knygynas