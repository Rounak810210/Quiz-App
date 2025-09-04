export async function fetchTrivia({ amount = 10, difficulty = '', category = '' } = {}) {
  const url = new URL('https://opentdb.com/api.php');
  url.searchParams.set('amount', String(amount));
  url.searchParams.set('type', 'multiple');
  if (difficulty) url.searchParams.set('difficulty', difficulty);
  if (category) url.searchParams.set('category', category);

  const res = await fetch(url.toString(), { cache: 'no-store' });
  if (!res.ok) throw new Error('Network error');
  const data = await res.json();
  if (!data || !Array.isArray(data.results)) throw new Error('Bad API shape');

  const decode = (s) => {
    const d = new DOMParser().parseFromString(s, 'text/html');
    return d.documentElement.textContent;
  };

  let id = 1;
  return data.results.map((q) => {
    const correct = decode(q.correct_answer);
    const incorrect = q.incorrect_answers.map(decode);
    return {
      id: id++,
      question: decode(q.question),
      correctAnswer: correct,
      incorrectAnswers: incorrect,
      difficulty: q.difficulty,
      category: q.category
    };
  });
}
