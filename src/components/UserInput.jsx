export default function UserInput({ onChange, userInput }) {
  return (
    <section id="user-input">
      <div className="input-group">
        <p>
          <label>initial investment</label>
          <input
            type="number"
            required
            value={userInput.initialInvestment}
            onChange={(e) => onChange(e.target.value, "initialInvestment")}
          />
        </p>
        <p>
          <label>annual investment </label>
          <input
            type="number"
            required
            value={userInput.annualInvestment}
            onChange={(e) => onChange(e.target.value, "annualInvestment")}
          />
        </p>
      </div>
      <div className="input-group">
        <p>
          <label>expected return </label>
          <input
            type="number"
            required
            value={userInput.expectedReturn}
            onChange={(e) => onChange(e.target.value, "expectedReturn")}
          />
        </p>
        <p>
          <label>duration </label>
          <input
            type="number"
            required
            value={userInput.duration}
            onChange={(e) => onChange(e.target.value, "duration")}
          />
        </p>
      </div>
    </section>
  );
}
