// Використовуємо глобальні об'єкти React/ReactDOM (підключені в index.html)
const { useState, useMemo } = React;

function diffDates(start, end) {
  // Обчислюємо різницю дат у днях + приблизно місяці/роки
  const ms = end - start;
  const days = Math.floor(ms / (1000 * 60 * 60 * 24));
  const months = Math.floor(days / 30.4375); // середня довжина місяця
  const years = Math.floor(days / 365.2425);
  return { days, months, years };
}

function ServiceCalculator() {
  const [start, setStart] = useState("");
  const [finish, setFinish] = useState("");

  const result = useMemo(() => {
    if (!start || !finish) return null;
    const s = new Date(start);
    const f = new Date(finish);
    if (isNaN(s) || isNaN(f) || f < s) return { error: "Оберіть коректний діапазон дат" };
    return diffDates(s, f);
  }, [start, finish]);

  return (
    <form onSubmit={(e) => e.preventDefault()} aria-label="Калькулятор строку служби">
      <label>
        Дата початку служби
        <input type="date" value={start} onChange={(e) => setStart(e.target.value)} />
      </label>
      <label>
        Дата завершення служби
        <input type="date" value={finish} onChange={(e) => setFinish(e.target.value)} />
      </label>
      <div className="result" role="status">
        {result ? (
          result.error ? (
            <span style={{ color: "var(--danger)" }}>{result.error}</span>
          ) : (
            <>
              <strong>Тривалість:</strong> {result.days} дн. (~{result.months} міс., ~{result.years} р.)
            </>
          )
        ) : (
          <span>Оберіть діапазон дат.</span>
        )}
      </div>
    </form>
  );
}

const root = ReactDOM.createRoot(document.getElementById("react-calculator"));
root.render(<ServiceCalculator />);
