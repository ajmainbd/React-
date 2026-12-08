
import "./hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">

        <h1>Explore Your Travel</h1>

        <p>
          Dolor sit amet consectetur. Nullam suspendisse vitae
          ultricies dolor adipiscing. In et odio enim quis
          sapien eu pharetra.
        </p>

        <div className="search-box">

          <input
            type="text"
            placeholder="Where go"
          />

          <select>
            <option value="">When</option>
            <option>January</option>
            <option>February</option>
            <option>March</option>
          </select>

          <select>
            <option value="">Select Type</option>
            <option>Adventure</option>
            <option>Beach</option>
            <option>Mountain</option>
          </select>

          <button>
            🔍 Find Now
          </button>

        </div>
      </div>
    </section>
  );
};

export default Hero;