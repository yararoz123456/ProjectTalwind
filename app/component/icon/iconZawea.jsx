
export default function RightAngleMinimal(props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      {...props}
    >
      <path
        d="M6 6v12M6 18h12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}