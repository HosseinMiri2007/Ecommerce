export default function Spinner() {
  return (
    <div className="col-span-full flex justify-center items-center h-64">
      <svg
        viewBox="25 25 50 50"
        className="w-[3.25em] animate-rotate4 origin-center"
      >
        <circle
          r="20"
          cy="50"
          cx="50"
          className="fill-none stroke-[hsl(214,97%,59%)] stroke-[2] stroke-dasharray-[1,200] stroke-dashoffset-0 stroke-linecap-round animate-dash4"
        />
      </svg>
    </div>
  );
}
