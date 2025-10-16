import type { SVGProps } from "react";

export const VicunaIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
        <path d="M16,17a2,2,0,0,1-2,2H10a2,2,0,0,1-2-2V12" />
        <path d="M12,12V9.5c0-1.2,1.3-2.5,3-2.5s3,1.3,3,2.5" />
        <path d="M12,12V9.5c0-1.2-1.3-2.5-3-2.5S6,8.3,6,9.5" />
        <path d="M12,19v-3" />
        <path d="M16,12h.5a1.5,1.5,0,0,1,0,3H16" />
        <path d="M8,12H7.5a1.5,1.5,0,0,0,0,3H8" />
    </svg>
);
