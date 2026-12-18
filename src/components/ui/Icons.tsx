import React, { useId } from "react";


export function LinkedInIcon({ className = "", style = {} }: { className?: string, style?: React.CSSProperties }) {
  return (
    <svg style={style} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}
export function XTwitterIcon({ className = "", style = {} }: { className?: string, style?: React.CSSProperties }) {
  return (
    <svg style={style} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}
export function GitHubIcon({ className = "", style = {} }: { className?: string, style?: React.CSSProperties }) {
  return (
    <svg style={style} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}
export function InstagramIcon({ className = "", style = {} }: { className?: string, style?: React.CSSProperties }) {
  return (
    <svg style={style} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678a6.162 6.162 0 100 12.324 6.162 6.162 0 100-12.324zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405a1.441 1.441 0 11-2.882 0 1.441 1.441 0 012.882 0z" />
    </svg>
  );
}

/* ─────────────────── REAL PARTNER / TECH BRAND LOGOS ─────────────────── */

export function SAPLogo({ className = "", style = {} }: { className?: string; style?: React.CSSProperties }) {
  const gradId = useId();
  return (
    <svg style={style} viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00B8F1" />
          <stop offset="100%" stopColor="#0052B4" />
        </linearGradient>
      </defs>
      <polygon points="0.6,6.5 22.8,6.5 11.9,17.5 0.6,17.5" fill="#FFFFFF" />
      <path
        fill={`url(#${gradId})`}
        fillRule="evenodd"
        d="M0 6.064v11.872h12.13L24 6.064zm3.264 2.208h.005c.863.001 1.915.245 2.676.633l-.82 1.43c-.835-.404-1.255-.442-1.73-.467-.708-.038-1.064.215-1.069.488-.007.332.669.633 1.305.838.964.306 2.19.715 2.377 1.9L7.77 8.437h2.046l2.064 5.576-.007-5.575h2.37c2.257 0 3.318.764 3.318 2.519 0 1.575-1.09 2.514-2.936 2.514h-.763l-.01 2.094-3.588-.003-.25-.908c-.37.122-.787.189-1.23.189-.456 0-.885-.071-1.263-.2l-.358.919-2 .006.09-.462c-.029.025-.057.05-.087.074-.535.43-1.208.629-2.037.644l-.213.002a5.075 5.075 0 0 1-2.581-.675l.73-1.448c.79.467 1.286.572 1.956.558.347-.007.598-.07.761-.239a.557.557 0 0 0 .156-.369c.007-.376-.53-.553-1.185-.756-.531-.164-1.135-.389-1.606-.735-.559-.41-.825-.924-.812-1.65a1.99 1.99 0 0 1 .566-1.377c.519-.537 1.357-.863 2.363-.863zm10.597 1.67v1.904h.521c.694 0 1.247-.23 1.248-.964 0-.709-.554-.94-1.248-.94zm-5.087.767l-.748 2.362c.223.085.481.133.757.133.268 0 .52-.047.742-.126l-.736-2.37z"
      />
    </svg>
  );
}

export function SAPRiseLogo({ className = "", style = {} }: { className?: string; style?: React.CSSProperties }) {
  const gradId = useId();
  return (
    <svg style={style} viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00C4F5" />
          <stop offset="100%" stopColor="#0052B4" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${gradId})`}
        d="M18.2 19.5H6.2C3.33 19.5 1 17.17 1 14.3c0-2.61 1.94-4.78 4.46-5.14C6.35 6.08 9.18 3.8 12.5 3.8c3.79 0 6.89 2.9 7.15 6.62 1.88.53 3.35 2.24 3.35 4.28 0 2.65-2.15 4.8-4.8 4.8z"
      />
      <path
        fill="#FFFFFF"
        d="M12.2 8.2l3.8 3.8h-2.35v4.3h-2.9V12H8.4l3.8-3.8z"
      />
    </svg>
  );
}

export function SalesforceLogo({ className = "", style = {} }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg style={style} viewBox="0 0 24 24" fill="#00A1E0" className={className} aria-hidden="true">
      <path d="M10.006 5.415a4.195 4.195 0 013.045-1.306c1.56 0 2.954.9 3.69 2.205.63-.3 1.35-.45 2.1-.45 2.85 0 5.159 2.34 5.159 5.22s-2.31 5.22-5.16 5.22c-.45 0-.884-.06-1.305-.165a3.975 3.975 0 01-3.57 2.235 3.96 3.96 0 01-1.83-.45 4.665 4.665 0 01-4.29 2.865 4.65 4.65 0 01-4.29-2.865 3.885 3.885 0 01-1.83.45C.84 18.375 0 16.65 0 14.985c0-1.35.615-2.58 1.665-3.39A4.32 4.32 0 011.5 10.2c0-2.46 2.01-4.47 4.47-4.47 1.29 0 2.46.555 3.27 1.44l.766.245z" />
    </svg>
  );
}

export function ZohoLogo({ className = "", style = {} }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg style={style} viewBox="0 0 24 24" className={className} aria-hidden="true">
      <g transform="rotate(-6 6.2 6.2)">
        <rect x="1.5" y="1.5" width="9.4" height="9.4" rx="2.1" fill="#E42527" />
        <path
          d="M4.1 4.2h4.2L4.1 8.2h4.2"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g transform="rotate(5 17.6 6.4)">
        <rect x="12.9" y="1.7" width="9.4" height="9.4" rx="2.1" fill="#089949" />
        <circle cx="17.6" cy="6.4" r="2.1" fill="none" stroke="#FFFFFF" strokeWidth="1.35" />
      </g>
      <g transform="rotate(5 6.4 17.6)">
        <rect x="1.7" y="12.9" width="9.4" height="9.4" rx="2.1" fill="#226DB4" />
        <path
          d="M4.4 15.3v4.6M8.4 15.3v4.6M4.4 17.6h4"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
      </g>
      <g transform="rotate(-6 17.8 17.8)">
        <rect x="13.1" y="13.1" width="9.4" height="9.4" rx="2.1" fill="#F5A623" />
        <circle cx="17.8" cy="17.8" r="2.1" fill="none" stroke="#FFFFFF" strokeWidth="1.35" />
      </g>
    </svg>
  );
}

export function AWSLogo({ className = "", style = {} }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg style={style} viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#232F3E"
        d="M6.763 10.036c0 .296.032.535.088.71.064.176.144.368.256.576.04.063.056.127.056.183 0 .08-.048.16-.152.24l-.503.335a.383.383 0 01-.208.072c-.08 0-.16-.04-.239-.112a2.47 2.47 0 01-.287-.374 6.18 6.18 0 01-.248-.467c-.622.734-1.405 1.101-2.347 1.101-.67 0-1.205-.191-1.596-.574-.391-.384-.59-.894-.59-1.533 0-.678.239-1.23.726-1.644.487-.415 1.133-.623 1.955-.623.272 0 .551.024.846.064.296.04.6.104.918.176v-.583c0-.607-.127-1.03-.375-1.277-.255-.248-.686-.367-1.3-.367-.28 0-.568.031-.863.103a6.395 6.395 0 00-.862.279 2.298 2.298 0 01-.28.104.488.488 0 01-.127.023c-.112 0-.168-.08-.168-.247v-.391c0-.128.016-.224.056-.28a.597.597 0 01.224-.167 4.588 4.588 0 011.015-.36 4.89 4.89 0 011.22-.152c.94 0 1.628.213 2.06.639.43.424.647 1.069.647 1.936v2.55zM4.1 11.36c.263 0 .534-.048.822-.144.287-.096.543-.271.758-.51.128-.152.224-.32.272-.512.047-.191.08-.423.08-.694v-.335a6.66 6.66 0 00-.735-.136 6.02 6.02 0 00-.75-.048c-.535 0-.926.104-1.19.32-.263.215-.39.518-.39.917 0 .375.095.655.295.846.191.2.47.296.838.296zm6.34 .862c-.144 0-.24-.024-.304-.08-.063-.048-.12-.16-.168-.311l-1.876-6.17a1.34 1.34 0 01-.072-.383c0-.152.08-.24.24-.24h.79c.152 0 .255.024.311.08.064.048.112.16.16.311l1.342 5.284 1.245-5.284c.04-.16.088-.263.152-.311a.556.556 0 01.32-.08h.646c.152 0 .256.024.32.08.063.048.12.16.151.311l1.261 5.348 1.381-5.348c.048-.16.104-.263.16-.311a.516.516 0 01.311-.08h.75c.16 0 .248.08.248.24 0 .048-.008.096-.016.152a1.372 1.372 0 01-.064.24l-1.924 6.17c-.048.16-.104.263-.168.311a.498.498 0 01-.303.08h-.694c-.152 0-.255-.024-.32-.08-.063-.056-.12-.16-.15-.32l-1.238-5.148-1.23 5.14c-.04.168-.088.272-.152.328-.063.048-.175.072-.32.072zm10.14.216c-.415 0-.83-.048-1.229-.152-.399-.096-.71-.2-.919-.312-.128-.064-.215-.136-.247-.2a.498.498 0 01-.048-.2v-.407c0-.167.064-.247.183-.247.048 0 .096.008.144.024.048.016.12.048.2.08.27.12.567.215.878.279.319.064.63.096.95.096.503 0 .894-.088 1.165-.264a.86.86 0 00.415-.758.777.777 0 00-.215-.559c-.144-.152-.415-.288-.807-.408l-1.157-.36c-.583-.183-1.015-.455-1.277-.815a1.9 1.9 0 01-.391-1.141c0-.328.072-.62.215-.878.144-.26.335-.487.575-.663.24-.184.519-.32.838-.416a3.527 3.527 0 011.005-.143c.176 0 .36.008.543.032.191.024.367.056.543.096.168.048.328.096.48.152.15.056.27.112.35.168.12.064.207.128.255.2a.44.44 0 01.064.24v.375c0 .168-.064.256-.183.256a.831.831 0 01-.303-.096 3.652 3.652 0 00-1.532-.311c-.455 0-.815.072-1.062.223-.247.152-.375.383-.375.694 0 .224.08.416.247.576.168.16.479.32.927.448l1.133.36c.574.183.99.44 1.237.767.248.327.367.702.367 1.117 0 .335-.072.64-.207.903-.144.264-.335.495-.583.687-.248.2-.543.344-.886.44-.36.104-.735.152-1.142.152z"
      />
      <path
        fill="#FF9900"
        d="M21.698 16.207c-2.626 1.94-6.442 2.969-9.722 2.969-4.598 0-8.74-1.7-11.87-4.526-.247-.224-.024-.527.272-.352 3.384 1.963 7.559 3.153 11.878 3.153 2.914 0 6.114-.607 9.06-1.852.44-.2.814.288.382.608zM22.792 14.96c-.336-.431-2.226-.207-3.08-.104-.255.032-.295-.192-.063-.36 1.508-1.06 3.982-.753 4.27-.399.287.36-.08 2.826-1.492 4.007-.215.183-.423.088-.327-.152.319-.79 1.03-2.562.692-2.992z"
      />
    </svg>
  );
}

export function MicrosoftLogo({ className = "", style = {} }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg style={style} viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="0" y="0" width="11.377" height="11.372" fill="#F25022" />
      <rect x="12.623" y="0" width="11.377" height="11.372" fill="#7FBA00" />
      <rect x="0" y="12.623" width="11.377" height="11.377" fill="#00A4EF" />
      <rect x="12.623" y="12.623" width="11.377" height="11.377" fill="#FFB900" />
    </svg>
  );
}

export function AzureLogo({ className = "", style = {} }: { className?: string; style?: React.CSSProperties }) {
  const gradLeft = useId();
  const gradRight = useId();
  return (
    <svg style={style} viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradLeft} x1="60%" y1="5%" x2="25%" y2="95%">
          <stop offset="0%" stopColor="#3CCBF4" />
          <stop offset="100%" stopColor="#0089D6" />
        </linearGradient>
        <linearGradient id={gradRight} x1="35%" y1="0%" x2="65%" y2="100%">
          <stop offset="0%" stopColor="#0078D4" />
          <stop offset="100%" stopColor="#114A8B" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${gradRight})`}
        d="M14.76 2.25H8.92a1.05 1.05 0 01.99.71l6.16 17.5a1.06 1.06 0 01-1 1.41h5.88a1.06 1.06 0 001-1.41l-6.2-17.5a1.05 1.05 0 00-.99-.71z"
      />
      <path
        fill="#005BA1"
        d="M18.35 14.3H8.85a.49.49 0 00-.34.84l6.1 5.68c.2.18.46.29.73.29h5.35z"
      />
      <path
        fill={`url(#${gradLeft})`}
        d="M8.94 2.25h5.82L8.7 20.19a1.06 1.06 0 01-1.0.72H2.28a1.06 1.06 0 01-1.0-1.4L7.94 2.97a1.06 1.06 0 011-.72z"
      />
    </svg>
  );
}

export function DockerLogo({ className = "", style = {} }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg style={style} viewBox="0 0 24 24" fill="#1D63ED" className={className} aria-hidden="true">
      <path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.185.185.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.185.185.186m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.185.186.186m5.893 2.715h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.186.186 0 00-.185-.186H5.136a.186.186 0 00-.186.186v1.887c0 .102.084.185.186.185m-2.92 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.082.185.185.185M23.763 9.89c-.065-.051-.672-.51-1.954-.51-.338.001-.676.03-1.01.087-.248-1.7-1.653-2.53-1.716-2.566l-.344-.199-.226.327c-.284.438-.49.922-.612 1.43-.23.97-.09 1.882.403 2.661-.595.332-1.55.413-1.744.42H.751a.751.751 0 00-.75.748 11.376 11.376 0 00.692 4.062c.545 1.428 1.355 2.48 2.41 3.124 1.18.72 3.13 1.132 5.332 1.132.904 0 1.82-.081 2.72-.247 1.266-.234 2.493-.68 3.63-1.318a11.277 11.277 0 002.685-2.177l.004-.003c.783-.926 1.262-1.867 1.633-2.732.015-.031.03-.063.05-.095H22a4.78 4.78 0 001.763-.286z" />
    </svg>
  );
}

export function KubernetesLogo({ className = "", style = {} }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg style={style} viewBox="0 0 24 24" className={className} aria-hidden="true">
      <polygon
        points="12,1.5 20.4,5.5 22.5,14.5 16.7,21.8 7.3,21.8 1.5,14.5 3.6,5.5"
        fill="#326CE5"
        stroke="#326CE5"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12.2" r="4.8" fill="none" stroke="#FFFFFF" strokeWidth="1.45" />
      <g stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round">
        <line x1="12" y1="10.2" x2="12" y2="4.5" />
        <line x1="13.6" y1="10.9" x2="18.0" y2="7.4" />
        <line x1="14.0" y1="12.7" x2="19.5" y2="13.9" />
        <line x1="12.9" y1="14.0" x2="15.3" y2="19.1" />
        <line x1="11.1" y1="14.0" x2="8.7" y2="19.1" />
        <line x1="10.0" y1="12.7" x2="4.5" y2="13.9" />
        <line x1="10.4" y1="10.9" x2="6.0" y2="7.4" />
      </g>
      <circle cx="12" cy="12.2" r="2.1" fill="#FFFFFF" />
      <circle cx="12" cy="12.2" r="0.85" fill="#326CE5" />
    </svg>
  );
}

export function PythonLogo({ className = "", style = {} }: { className?: string; style?: React.CSSProperties }) {
  const blueGrad = useId();
  const yellowGrad = useId();
  return (
    <svg style={style} viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={blueGrad} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4B8BBE" />
          <stop offset="100%" stopColor="#306998" />
        </linearGradient>
        <linearGradient id={yellowGrad} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFE052" />
          <stop offset="100%" stopColor="#E5A500" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${blueGrad})`}
        fillRule="evenodd"
        d="M11.91 1.5c-5.32 0-4.99 2.31-4.99 2.31l.01 2.39h5.08v.72H4.91S1.5 6.53 1.5 11.91s2.98 5.19 2.98 5.19h1.78v-2.5s-.1-2.98 2.93-2.98h5.04s2.83.05 2.83-2.74V4.29S17.49 1.5 11.91 1.5zm-2.8 1.61a.92.92 0 110 1.84.92.92 0 010-1.84z"
      />
      <path
        fill={`url(#${yellowGrad})`}
        fillRule="evenodd"
        d="M12.09 22.5c5.32 0 4.99-2.31 4.99-2.31l-.01-2.39h-5.08v-.72h7.1s3.41.39 3.41-4.99-2.98-5.19-2.98-5.19h-1.78v2.5s.1 2.98-2.93 2.98H9.77s-2.83-.05-2.83 2.74v4.59s-.43 2.79 5.15 2.79zm2.8-1.61a.92.92 0 110-1.84.92.92 0 010 1.84z"
      />
    </svg>
  );
}

export function NodejsLogo({ className = "", style = {} }: { className?: string; style?: React.CSSProperties }) {
  const gradId = useId();
  return (
    <svg style={style} viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#6CC24A" />
          <stop offset="100%" stopColor="#3C873A" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${gradId})`}
        d="M11.998 24c-.321 0-.641-.084-.922-.247l-2.936-1.737c-.438-.245-.224-.332-.08-.383.585-.203.703-.25 1.328-.604.065-.037.151-.023.218.017l2.256 1.339a.29.29 0 00.272 0l8.795-5.076a.277.277 0 00.134-.238V6.921a.28.28 0 00-.137-.242L11.998 1.6a.274.274 0 00-.27 0L2.933 6.68a.282.282 0 00-.14.243v10.15a.27.27 0 00.138.236l2.409 1.392c1.307.654 2.108-.116 2.108-.89V7.787c0-.142.114-.253.256-.253h1.115c.139 0 .255.112.255.253v10.021c0 1.745-.95 2.745-2.604 2.745-.508 0-.909 0-2.026-.551L2.28 18.675A1.857 1.857 0 011.357 17.07V6.921c0-.681.363-1.317.953-1.658L11.106.187a1.93 1.93 0 011.846 0l8.794 5.076c.585.34.952.977.952 1.658v10.15c0 .68-.367 1.316-.952 1.655l-8.794 5.076a1.905 1.905 0 01-.954.198z"
      />
    </svg>
  );
}

export function ReactLogo({ className = "", style = {} }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg style={style} viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="2.1" fill="#087EA4" />
      <g fill="none" stroke="#149ECA" strokeWidth="1.25">
        <ellipse cx="12" cy="12" rx="10" ry="3.8" />
        <ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(120 12 12)" />
      </g>
    </svg>
  );
}

export function NextjsLogo({ className = "", style = {} }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg style={style} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M11.572 0c-.176.001-.349.004-.527.01C4.917.213.091 5.118.003 11.248c-.09 6.237 4.827 11.397 11.016 11.747l.005.001a10.06 10.06 0 001.06-.006c.19-.01.378-.025.566-.046 5.91-.633 10.426-5.625 10.346-11.66C22.916 5.062 17.838.04 11.572 0zm.034 1.983c5.37.056 9.716 4.463 9.716 9.898 0 5.166-3.904 9.433-8.923 9.945l-.012.001V13.67l6.26 8.157-.006-.004c-.198.12-.404.23-.617.328l-5.637-7.35v8.967c-.256.016-.516.022-.775.022a9.922 9.922 0 01-5.696-1.784l.014.01L12.527 13.8V3.57c-.173-.01-.347-.014-.523-.014-.084 0-.168.001-.251.004l-.012-.001V12.5L5.993 3.953a9.905 9.905 0 015.613-1.97z" />
    </svg>
  );
}

export function OpenAILogo({ className = "", style = {} }: { className?: string; style?: React.CSSProperties }) {
  const gradId = useId();
  return (
    <svg style={style} viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10A37F" />
          <stop offset="100%" stopColor="#0D9488" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${gradId})`}
        d="M22.282 9.821a5.985 5.985 0 00-.516-4.91 6.046 6.046 0 00-6.51-2.9A6.065 6.065 0 0011.67.333a6.047 6.047 0 00-5.776 4.218 6.044 6.044 0 00-4.04 2.933 6.065 6.065 0 00.742 7.105 5.985 5.985 0 00.517 4.911 6.046 6.046 0 006.51 2.9A6.07 6.07 0 0013.207 24a6.047 6.047 0 005.776-4.218 6.044 6.044 0 004.04-2.933 6.065 6.065 0 00-.741-7.028zM13.207 22.92a4.486 4.486 0 01-2.882-1.049l.143-.082 4.79-2.767a.778.778 0 00.392-.68v-6.747l2.025 1.168a.072.072 0 01.04.055v5.588a4.516 4.516 0 01-4.508 4.514zm-9.696-4.14a4.488 4.488 0 01-.537-3.016l.143.085 4.79 2.767a.778.778 0 00.785 0l5.847-3.375v2.337a.071.071 0 01-.028.061l-4.842 2.796a4.509 4.509 0 01-6.158-1.655zm-1.263-10.48A4.5 4.5 0 014.604 5.97l-.003.16v5.534a.776.776 0 00.391.676l5.846 3.374-2.024 1.168a.072.072 0 01-.068.005l-4.842-2.795a4.513 4.513 0 01-1.655-6.162zm16.676 3.88L14.077 8.8l2.025-1.169a.072.072 0 01.068-.005l4.842 2.796a4.505 4.505 0 01-.695 8.13v-5.694a.778.778 0 00-.393-.68zm2.015-3.028l-.143-.085-4.79-2.768a.778.778 0 00-.785 0L9.373 9.673V7.336a.072.072 0 01.028-.06l4.842-2.797a4.508 4.508 0 016.696 4.674zm-12.67 4.168l-2.024-1.168a.072.072 0 01-.04-.055V6.508a4.507 4.507 0 017.392-3.466l-.143.082-4.79 2.767a.778.778 0 00-.392.68zm1.1-2.369l2.603-1.503 2.604 1.503v3.005l-2.604 1.503-2.603-1.503z"
      />
    </svg>
  );
}

export function SnowflakeLogo({ className = "", style = {} }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg style={style} viewBox="0 0 24 24" fill="#29B5E8" className={className} aria-hidden="true">
      <path d="M24 3.459c0 .646-.418 1.18-1.141 1.18-.723 0-1.142-.534-1.142-1.18 0-.647.419-1.18 1.142-1.18.723 0 1.141.533 1.141 1.18zm-.228 0c0-.533-.38-.951-.913-.951s-.913.38-.913.95c0 .533.38.952.913.952.57 0 .913-.419.913-.951zm-1.37-.533h.495c.266 0 .456.152.456.38 0 .153-.076.229-.19.305l.19.266v.038h-.266l-.19-.266h-.229v.266h-.266zm.495.228h-.229v.267h.229c.114 0 .152-.038.152-.114.038-.077-.038-.153-.152-.153zM7.602 12.4c.038-.151.076-.304.076-.456 0-.114-.038-.228-.038-.342-.114-.343-.304-.647-.646-.838l-4.87-2.777c-.685-.38-1.56-.152-1.94.533-.381.685-.153 1.56.532 1.94l2.701 1.56-2.701 1.56c-.685.38-.913 1.256-.533 1.94.38.685 1.256.914 1.94.533l4.832-2.777c.343-.267.571-.533.647-.876zm1.332 2.626c-.266-.038-.57.038-.837.19l-4.832 2.777c-.685.38-.913 1.256-.532 1.94.38.686 1.255.914 1.94.533l2.701-1.56v3.12c0 .8.647 1.408 1.446 1.408.799 0 1.407-.647 1.407-1.408v-5.592c0-.761-.57-1.37-1.293-1.408zm4.946-6.088c.266.038.57-.038.837-.19l4.832-2.777c.685-.38.913-1.256.532-1.94-.38-.686-1.255-.914-1.94-.533l-2.701 1.56V1.975c0-.799-.647-1.408-1.446-1.408-.799 0-1.446.609-1.446 1.408V7.53c0 .76.609 1.37 1.332 1.407zM3.265 5.97l4.832 2.777c.266.152.533.19.837.19.723-.038 1.331-.684 1.331-1.407V1.975c0-.799-.646-1.408-1.407-1.408-.799 0-1.446.647-1.446 1.408v3.12l-2.701-1.56c-.685-.38-1.56-.152-1.94.533-.419.646-.19 1.521.494 1.902zm9.093 6.011a.412.412 0 00-.114-.266l-.57-.571a.346.346 0 00-.267-.114.412.412 0 00-.266.114l-.571.57a.411.411 0 00-.114.267c0 .076.038.19.114.267l.57.57a.345.345 0 00.267.114c.076 0 .19-.038.266-.114l.571-.57a.412.412 0 00.114-.267zm1.598.533L11.94 14.53c-.039.038-.153.114-.229.114h-.608a.411.411 0 01-.267-.114L8.82 12.514a.408.408 0 01-.076-.229v-.608c0-.076.038-.19.114-.267l2.016-2.016a.41.41 0 01.267-.114h.608a.41.41 0 01.267.114l2.016 2.016a.347.347 0 01.114.267v.608c-.076.077-.114.19-.19.229zm5.593 5.44l-4.832-2.777c-.266-.152-.57-.19-.837-.152-.723.038-1.332.684-1.332 1.408v5.554c0 .8.647 1.408 1.408 1.408.799 0 1.446-.647 1.446-1.408v-3.12l2.7 1.56c.686.38 1.561.152 1.941-.533.419-.646.19-1.521-.494-1.94zm2.549-7.533l-2.701 1.56 2.7 1.56c.686.38.914 1.256.533 1.94-.38.685-1.255.913-1.94.533l-4.832-2.778a1.644 1.644 0 01-.647-.798c-.037-.153-.076-.305-.076-.457 0-.114.039-.228.039-.342.114-.343.342-.647.646-.837l4.832-2.778c.685-.38 1.56-.152 1.94.533.457.609.19 1.484-.494 1.864" />
    </svg>
  );
}

export function FlutterLogo({ className = "", style = {} }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg style={style} viewBox="0 0 24 24" className={className} aria-hidden="true">
      <polygon points="14.314,0 2.3,12 6.13,15.83 22.15,0" fill="#54C5F8" />
      <polygon points="14.314,11.16 7.97,17.5 11.89,21.42 22.15,11.16" fill="#54C5F8" />
      <polygon points="11.89,21.42 14.315,23.845 22.15,23.845 15.81,17.5" fill="#027DFD" />
      <polygon points="11.89,21.42 15.81,17.5 17.66,19.35" fill="#01579B" />
    </svg>
  );
}

export function PowerBILogo({ className = "", style = {} }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg style={style} viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="13.8" y="2" width="5.7" height="20" rx="1.2" fill="#C87A05" />
      <rect x="9.15" y="7" width="5.7" height="15" rx="1.2" fill="#E9AF00" />
      <rect x="4.5" y="12" width="5.7" height="10" rx="1.2" fill="#F6D728" />
    </svg>
  );
}

export function DatabricksLogo({ className = "", style = {} }: { className?: string; style?: React.CSSProperties }) {
  const gradId = useId();
  return (
    <svg style={style} viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF5F46" />
          <stop offset="100%" stopColor="#E62410" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${gradId})`}
        d="M.95 14.184L12 20.403l9.919-5.55v2.21L12 22.662l-11.05-5.6v-2.878zm0-4.15L12 16.254l11.05-6.22v2.21L12 18.463.95 12.244v-2.21zm11.05-8.63L23.05 7.6 12 13.818.95 7.6 12 1.404z"
      />
    </svg>
  );
}

export function ManageEngineMark({ className = "", style = {} }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg style={style} viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M5.5 14.2c2.5-3.4 7.3-3.9 10.6-1.1" fill="none" stroke="#E32629" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M4.2 11.4c3.6-4.7 10.4-5.4 14.8-1.4" fill="none" stroke="#00A651" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M3.1 8.4c4.9-6 13.7-6.8 18.9-1.5" fill="none" stroke="#0072BC" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M18.6 18.8c2.9-3.6 3.5-8.6 1.6-12.5" fill="none" stroke="#F7941D" strokeWidth="2.1" strokeLinecap="round" />
      <circle cx="10.2" cy="17.6" r="2.6" fill="#171717" />
    </svg>
  );
}

export function ManageEngineLogo({ className = "", style = {} }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg style={style} viewBox="0 0 205 42" className={className} aria-hidden="true">
      <text
        x="4"
        y="30"
        fill="#171717"
        fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
        fontSize="22"
        letterSpacing="-0.5"
      >
        <tspan fontWeight="800">Manage</tspan>
        <tspan fontWeight="500">Engine</tspan>
      </text>
      <path d="M167 15.5c4.5-4.4 11.6-4.4 16 0" fill="none" stroke="#E32629" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M164 11.5c6-5.8 15.6-5.8 21.6 0" fill="none" stroke="#00A651" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M161 7.5c7.5-7 19.6-6.8 27 0.4" fill="none" stroke="#0072BC" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M184.5 31.5c5.2-5 6.8-12.8 4-19.5" fill="none" stroke="#F7941D" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

/* ─────────────────── COLORFUL ENTERPRISE CAPABILITY ICONS ─────────────────── */

export function ITInfrastructureIcon({ className = "", style = {} }: { className?: string; style?: React.CSSProperties }) {
  const gradId = useId();
  return (
    <svg style={style} viewBox="0 0 36 36" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${gradId})`}
        d="M26.5 18.5H10a5.5 5.5 0 01-.55-10.97A7 7 0 0123.1 7a5.5 5.5 0 013.4 11.5z"
      />
      <rect x="6" y="21" width="24" height="5.5" rx="1.5" fill="#1E293B" />
      <circle cx="10" cy="23.75" r="1.2" fill="#10B981" />
      <rect x="14" y="23" width="12" height="1.5" rx="0.75" fill="#94A3B8" />
      <rect x="6" y="28" width="24" height="5.5" rx="1.5" fill="#334155" />
      <circle cx="10" cy="30.75" r="1.2" fill="#38BDF8" />
      <rect x="14" y="30" width="12" height="1.5" rx="0.75" fill="#94A3B8" />
    </svg>
  );
}

export function CustomSoftwareIcon({ className = "", style = {} }: { className?: string; style?: React.CSSProperties }) {
  const gradId = useId();
  return (
    <svg style={style} viewBox="0 0 36 36" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#4338CA" />
        </linearGradient>
      </defs>
      <rect x="3" y="5" width="30" height="26" rx="3.5" fill="#EFF6FF" stroke="#C7D2FE" strokeWidth="1.5" />
      <path d="M3 8.5A3.5 3.5 0 016.5 5h23A3.5 3.5 0 0133 8.5V12H3V8.5z" fill={`url(#${gradId})`} />
      <circle cx="7.5" cy="8.5" r="1.1" fill="#F87171" />
      <circle cx="11" cy="8.5" r="1.1" fill="#FBBF24" />
      <circle cx="14.5" cy="8.5" r="1.1" fill="#34D399" />
      <path d="M13 18l-4 3.5 4 3.5" fill="none" stroke="#4F46E5" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M23 18l4 3.5-4 3.5" fill="none" stroke="#06B6D4" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M19.5 16.5l-3 10" fill="none" stroke="#0F172A" strokeWidth="2.1" strokeLinecap="round" />
    </svg>
  );
}

export function AppliedAIIcon({ className = "", style = {} }: { className?: string; style?: React.CSSProperties }) {
  const gradId = useId();
  return (
    <svg style={style} viewBox="0 0 36 36" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10A37F" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
      </defs>
      <g stroke="#0EA5E9" strokeWidth="2" strokeLinecap="round">
        <line x1="13" y1="3.5" x2="13" y2="7" />
        <line x1="18" y1="3.5" x2="18" y2="7" />
        <line x1="23" y1="3.5" x2="23" y2="7" />
        <line x1="13" y1="29" x2="13" y2="32.5" />
        <line x1="18" y1="29" x2="18" y2="32.5" />
        <line x1="23" y1="29" x2="23" y2="32.5" />
        <line x1="3.5" y1="13" x2="7" y2="13" />
        <line x1="3.5" y1="18" x2="7" y2="18" />
        <line x1="3.5" y1="23" x2="7" y2="23" />
        <line x1="29" y1="13" x2="32.5" y2="13" />
        <line x1="29" y1="18" x2="32.5" y2="18" />
        <line x1="29" y1="23" x2="32.5" y2="23" />
      </g>
      <rect x="7" y="7" width="22" height="22" rx="4.5" fill={`url(#${gradId})`} />
      <path
        fill="#FFFFFF"
        d="M18 11.5l1.65 4.85 4.85 1.65-4.85 1.65L18 24.5l-1.65-4.85L11.5 18l4.85-1.65L18 11.5z"
      />
    </svg>
  );
}

export function NetworkSecurityIcon({ className = "", style = {} }: { className?: string; style?: React.CSSProperties }) {
  const gradId = useId();
  return (
    <svg style={style} viewBox="0 0 36 36" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${gradId})`}
        d="M18 3L5.5 8.2v8.6c0 8.1 5.34 15.16 12.5 17.2 7.16-2.04 12.5-9.1 12.5-17.2V8.2L18 3z"
      />
      <rect x="13" y="16" width="10" height="8" rx="1.8" fill="#FBBF24" />
      <path d="M15 16v-2.5a3 3 0 016 0V16" fill="none" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
      <circle cx="18" cy="20" r="1.2" fill="#1E293B" />
    </svg>
  );
}

export function SecurityAuditIcon({ className = "", style = {} }: { className?: string; style?: React.CSSProperties }) {
  const gradId = useId();
  return (
    <svg style={style} viewBox="0 0 36 36" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${gradId})`}
        d="M16.5 3.5L5 8.2v7.8c0 7.4 4.9 13.85 11.5 15.7 6.6-1.85 11.5-8.3 11.5-15.7V8.2L16.5 3.5z"
      />
      <path d="M11.5 17.5l3.5 3.5 7-7" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="26.5" cy="25.5" r="5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
      <line x1="30" y1="29" x2="33.5" y2="32.5" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function SystemAuditIcon({ className = "", style = {} }: { className?: string; style?: React.CSSProperties }) {
  const gradId = useId();
  return (
    <svg style={style} viewBox="0 0 36 36" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#14B8A6" />
          <stop offset="100%" stopColor="#0F766E" />
        </linearGradient>
      </defs>
      <rect x="4" y="6" width="28" height="24" rx="3.5" fill="#F0FDFA" stroke={`url(#${gradId})`} strokeWidth="2" />
      <rect x="9.5" y="18" width="4" height="7" rx="1" fill="#0284C7" />
      <rect x="16" y="13.5" width="4" height="11.5" rx="1" fill="#10B981" />
      <rect x="22.5" y="10.5" width="4" height="14.5" rx="1" fill="#F59E0B" />
      <circle cx="28.5" cy="9.5" r="4.5" fill="#10B981" />
      <path d="M26.5 9.5l1.4 1.4 2.8-2.8" fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ─────────────────── COLORFUL PRODUCT CATEGORY & SUITE SVG ICONS ─────────────────── */

export function IndustrialSolutionsIcon({ className = "", style = {} }: { className?: string; style?: React.CSSProperties }) {
  const gradId = useId();
  return (
    <svg style={style} viewBox="0 0 36 36" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1E40AF" />
        </linearGradient>
      </defs>
      {/* Chimney stack & telemetry node */}
      <rect x="25" y="5" width="5.5" height="13" rx="1.2" fill="#1E293B" />
      <rect x="24.2" y="5" width="7.1" height="3" rx="1" fill="#F59E0B" />
      {/* Factory stepped roof & chassis */}
      <path
        fill={`url(#${gradId})`}
        d="M4 31V15.2l8.5 4.8v-4.8l8.5 4.8V12h11v19H4z"
      />
      {/* Illuminated factory floor bays */}
      <rect x="7.5" y="23.5" width="4.5" height="4" rx="0.8" fill="#BAE6FD" />
      <rect x="14.5" y="23.5" width="4.5" height="4" rx="0.8" fill="#38BDF8" />
      <rect x="22" y="21" width="6.5" height="10" rx="1" fill="#1E293B" />
      <circle cx="25.25" cy="25.5" r="2" fill="#10B981" />
    </svg>
  );
}

export function PeopleSolutionsIcon({ className = "", style = {} }: { className?: string; style?: React.CSSProperties }) {
  const gradId = useId();
  return (
    <svg style={style} viewBox="0 0 36 36" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#0F766E" />
        </linearGradient>
      </defs>
      {/* Secondary team member */}
      <circle cx="24.5" cy="11.5" r="4" fill="#334155" />
      <path
        fill="#475569"
        d="M19.5 29v-4.2c0-2.9 2.3-5.3 5.2-5.3h1.6c2.9 0 5.2 2.4 5.2 5.3V29h-12z"
      />
      {/* Primary workforce profile */}
      <circle cx="13.5" cy="10.5" r="5" fill={`url(#${gradId})`} />
      <path
        fill={`url(#${gradId})`}
        d="M4.5 30v-5.2c0-3.7 3-6.8 6.8-6.8h4.4c3.8 0 6.8 3.1 6.8 6.8V30h-18z"
      />
      {/* Safety / certification shield badge */}
      <circle cx="27.5" cy="25.5" r="5.2" fill="#F59E0B" />
      <path d="M25.3 25.5l1.6 1.6 3-3" fill="none" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CXSolutionsIcon({ className = "", style = {} }: { className?: string; style?: React.CSSProperties }) {
  const gradId = useId();
  return (
    <svg style={style} viewBox="0 0 36 36" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FB923C" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>
      {/* Bag / Experience chassis */}
      <rect x="5" y="10" width="23" height="21" rx="4" fill={`url(#${gradId})`} />
      <path
        d="M11.5 10V7.5a5 5 0 0110 0V10"
        fill="none"
        stroke="#1E293B"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Analytics smile / trend arc */}
      <path
        d="M11.5 19.5c2.2 2.4 7.8 2.4 10 0"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      {/* Green loyalty / quality star pill */}
      <circle cx="26.5" cy="11.5" r="5.5" fill="#10B981" />
      <path
        fill="#FFFFFF"
        d="M26.5 8l.95 2.15 2.35.25-1.75 1.55.5 2.3-2.05-1.2-2.05 1.2.5-2.3-1.75-1.55 2.35-.25L26.5 8z"
      />
    </svg>
  );
}

export function OfficeDigitizationIcon({ className = "", style = {} }: { className?: string; style?: React.CSSProperties }) {
  const gradId = useId();
  return (
    <svg style={style} viewBox="0 0 36 36" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#4338CA" />
        </linearGradient>
      </defs>
      {/* Secondary dark annex tower */}
      <rect x="20" y="13" width="11" height="18" rx="2" fill="#1E293B" />
      {/* Primary digital tower */}
      <rect x="5" y="6" width="18" height="25" rx="2.5" fill={`url(#${gradId})`} />
      {/* Crisp cyan floor matrix */}
      <rect x="8.5" y="10.5" width="3.5" height="3.2" rx="0.7" fill="#BAE6FD" />
      <rect x="14.5" y="10.5" width="3.5" height="3.2" rx="0.7" fill="#BAE6FD" />
      <rect x="8.5" y="16" width="3.5" height="3.2" rx="0.7" fill="#38BDF8" />
      <rect x="14.5" y="16" width="3.5" height="3.2" rx="0.7" fill="#BAE6FD" />
      <rect x="11.5" y="24" width="5" height="7" rx="1" fill="#0F172A" />
      {/* Digital workflow approval seal */}
      <circle cx="27" cy="9.5" r="5" fill="#10B981" />
      <path d="M24.8 9.5l1.5 1.5 2.9-2.9" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function AttendanceTimeIcon({ className = "", style = {} }: { className?: string; style?: React.CSSProperties }) {
  const gradId = useId();
  return (
    <svg style={style} viewBox="0 0 36 36" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
      </defs>
      <circle cx="17.5" cy="18.5" r="13" fill={`url(#${gradId})`} />
      <circle cx="17.5" cy="18.5" r="9.5" fill="#EFF6FF" />
      <path d="M17.5 12.5v6.2l4.2 2.4" fill="none" stroke="#1E293B" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="28" cy="9.5" r="5" fill="#10B981" />
      <path d="M25.9 9.5l1.4 1.4 2.8-2.8" fill="none" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}


