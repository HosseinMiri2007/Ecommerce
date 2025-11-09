export default function Button({ title='title',bg="blue" }) {
  return (
    <button className={`mt-8 w-full bg-${bg}-500 hover:bg-${bg}-600 transition-colors py-3 rounded-xl font-bold text-lg`}>
      {title}
    </button>
  );
}
