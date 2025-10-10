import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      {...props}
    >
      <title>Collabosphere Logo</title>
      <path
        fillRule="evenodd"
        d="M10 2h4v7a1 1 0 001 1h7v4h-7a1 1 0 00-1 1v7h-4v-7a1 1 0 00-1-1H2v-4h7a1 1 0 001-1V2zm4.5 9a2.5 2.5 0 10-5 0 2.5 2.5 0 005 0z"
        clipRule="evenodd"
      />
      <path d="M14.28 15.603a3.5 3.5 0 01-1.396 2.053c-.56.402-1.2.66-1.884.744v-3.523a3.493 3.493 0 012.38-3.325l.9 1.051zm-4.56 0l-.9-1.051a3.493 3.493 0 012.38 3.325v3.523c-.684-.084-1.324-.342-1.884-.744a3.5 3.5 0 01-1.396-2.053zM9.72 8.397a3.5 3.5 0 011.396-2.053c.56-.402 1.2-.66 1.884-.744v3.523A3.493 3.493 0 0110.62 12.5l-.9-1.051zM14.28 8.397l.9 1.051A3.493 3.493 0 0113.38 6.1v-3.523c.684.084 1.324.342 1.884.744a3.5 3.5 0 011.396 2.053z" />
    </svg>
  );
}
