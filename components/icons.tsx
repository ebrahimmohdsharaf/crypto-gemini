import React from 'react';

export const BitcoinIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" fill="#F7931A"/>
    <path d="M15.06 14.37C14.49 14.73 13.62 15.01 12.83 15.01C11.39 15.01 10.5 14.59 10.5 13.59C10.5 12.59 11.39 12.17 12.83 11.75L13.55 11.51C14.71 11.13 15.25 10.63 15.25 9.77C15.25 8.71 14.3 8.21 13.04 8.21C11.83 8.21 10.96 8.62 10.36 8.94L10 8.75V7.07L10.36 7C11.23 6.58 12.17 6.32 13.04 6.32C15.25 6.32 16.75 7.15 16.75 8.94C16.75 10.23 15.82 10.99 14.15 11.47L13.43 11.71C12.33 12.06 11.75 12.5 11.75 13.25C11.75 13.91 12.28 14.33 12.83 14.33C13.88 14.33 14.51 13.98 15.1 13.67L15.42 13.84V15.54L15.06 15.68V15.68C15.06 15.68 15.06 14.37 15.06 14.37Z" fill="white"/>
    <path d="M12 17.5V15.75" stroke="white" strokeWidth="1.5"/>
    <path d="M12 6.25V8" stroke="white" strokeWidth="1.5"/>
    <path d="M13.5 17V15.75" stroke="white" strokeWidth="1.5"/>
    <path d="M13.5 6.25V7.25" stroke="white" strokeWidth="1.5"/>
  </svg>
);

export const EthereumIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L11.72 2.76L5 11.5L12 15L19 11.5L12.28 2.76L12 2Z" fill="#627EEA"/>
    <path d="M12 16.25V22L19 12.75L12 16.25Z" fill="#4655A2"/>
    <path d="M12 16.25L5 12.75L12 22V16.25Z" fill="#627EEA"/>
    <path d="M12 15L19 11.5L12 8L12 15Z" fill="#4655A2"/>
    <path d="M5 11.5L12 15V8L5 11.5Z" fill="#627EEA"/>
  </svg>
);

export const RippleIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" fill="black"/>
    <path d="M14.6 9.4C14.6 8.62 13.98 8 13.2 8H10.8C10.02 8 9.4 8.62 9.4 9.4V10.6C9.4 11.38 10.02 12 10.8 12H13.2C13.98 12 14.6 11.38 14.6 10.6V9.4Z" fill="white"/>
    <path d="M14.6 13.4C14.6 12.62 13.98 12 13.2 12H10.8C10.02 12 9.4 12.62 9.4 13.4V14.6C9.4 15.38 10.02 16 10.8 16H13.2C13.98 16 14.6 15.38 14.6 14.6V13.4Z" fill="white"/>
    <path d="M10.6 8C10.6 7.22 9.98 6.6 9.2 6.6H6.8C6.02 6.6 5.4 7.22 5.4 8V9.2C5.4 9.98 6.02 10.6 6.8 10.6H9.2C9.98 10.6 10.6 9.98 10.6 9.2V8Z" fill="white"/>
    <path d="M18.6 14.8C18.6 14.02 17.98 13.4 17.2 13.4H14.8C14.02 13.4 13.4 14.02 13.4 14.8V16C13.4 16.78 14.02 17.4 14.8 17.4H17.2C17.98 17.4 18.6 16.78 18.6 16V14.8Z" fill="white"/>
  </svg>
);

export const SolanaIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 81" fill="none">
        <path fillRule="evenodd" clipRule="evenodd" d="M0 40.5C0 18.132 18.132 0 40.5 0H108V40.5C108 62.868 89.868 81 67.5 81H0V40.5Z" fill="url(#solana-gradient-1)"/>
        <path fillRule="evenodd" clipRule="evenodd" d="M108 40.5C108 62.868 89.868 81 67.5 81H0V40.5C0 18.132 18.132 0 40.5 0H108V40.5Z" fill="url(#solana-gradient-2)"/>
        <path fillRule="evenodd" clipRule="evenodd" d="M0 40.5C0 18.132 18.132 0 40.5 0H108V40.5C108 62.868 89.868 81 67.5 81H0V40.5Z" fill="url(#solana-gradient-3)"/>
        <defs>
            <linearGradient id="solana-gradient-1" x1="108" y1="0" x2="0" y2="81" gradientUnits="userSpaceOnUse"><stop stopColor="#9945FF"/><stop offset="1" stopColor="#14F195"/></linearGradient>
            <linearGradient id="solana-gradient-2" x1="108" y1="0" x2="0" y2="81" gradientUnits="userSpaceOnUse"><stop stopColor="#9945FF"/><stop offset="1" stopColor="#14F195"/></linearGradient>
            <linearGradient id="solana-gradient-3" x1="0" y1="81" x2="108" y2="0" gradientUnits="userSpaceOnUse"><stop stopColor="#00FFA3"/><stop offset="1" stopColor="white"/></linearGradient>
        </defs>
    </svg>
);

export const StellarIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" fill="#000000"/>
        <path d="M12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2Z" stroke="white" strokeWidth="1.5"/>
        <path d="M17 12C17 14.7614 14.7614 17 12 17C9.23858 17 7 14.7614 7 12C7 9.23858 9.23858 7 12 7" stroke="white" strokeWidth="1.5"/>
        <path d="M12 2V22" stroke="white" strokeWidth="1.5"/>
    </svg>
);

export const CardanoIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="cardano-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#0033ad', stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: '#0053ff', stopOpacity: 1 }} />
            </linearGradient>
        </defs>
        <circle cx="12" cy="12" r="10" fill="url(#cardano-grad)" />
        <path fillRule="evenodd" clipRule="evenodd" d="M12.0001 18.2C15.4184 18.2 18.2001 15.4183 18.2001 12C18.2001 8.58172 15.4184 5.8 12.0001 5.8C8.58178 5.8 5.80005 8.58172 5.80005 12C5.80005 15.4183 8.58178 18.2 12.0001 18.2ZM12.0001 16.8C14.651 16.8 16.8001 14.651 16.8001 12C16.8001 9.34903 14.651 7.2 12.0001 7.2C9.34909 7.2 7.20005 9.34903 7.20005 12C7.20005 14.651 9.34909 16.8 12.0001 16.8ZM13.8441 12.65L15.1001 13.9C15.1001 13.9 15.1001 14.55 14.4501 15.2C13.8001 15.85 13.1501 15.85 13.1501 15.85L11.5221 14.2L13.8441 12.65ZM10.4781 9.8L8.90005 11.35C8.90005 11.35 8.25005 12 8.90005 12.65C9.55005 13.3 10.2001 13.3 10.2001 13.3L12.4781 11.05L10.4781 9.8ZM12.8501 9.14995L11.1501 10.85L10.8501 10.55L9.35005 9.04995C9.35005 9.04995 9.10005 8.54995 9.60005 8.04995C10.1 7.54995 10.8501 7.54995 10.8501 7.54995L12.8501 9.14995ZM14.6501 10.1L13.1501 11.6L13.4721 11.922L14.9501 13.4C14.9501 13.4 15.2 13.9 14.7 14.4C14.2 14.9 13.4501 14.9 13.4501 14.9L11.1501 12.95L13.8001 10.3L14.6501 10.1Z" fill="white"/>
    </svg>
);

export const ChainlinkIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" fill="#375BD2"/>
        <path d="M9.825 14.66L12 12.485L16.35 15.51L17.5 14L12 10L6.5 14L7.65 15.51L9.825 14.66ZM9.825 10.34L12 12.515L16.35 9.49L17.5 11L12 15L6.5 11L7.65 9.49L9.825 10.34Z" fill="white"/>
    </svg>
);

export const LitecoinIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" fill="#A6A9AA"/>
        <path d="M10.8 17L13 7H11L9.5 13.5L8 14L10.8 17Z" fill="white"/>
    </svg>
);

export const PolygonIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" fill="#8247E5"/>
        <path d="M12 15.4L15.3 13.4V9.6L12 7.6L8.7 9.6V13.4L12 15.4ZM12 16.8L7.9 14.3V8.7L12 6.2L16.1 8.7V14.3L12 16.8Z" fill="white"/>
    </svg>
);

export const UniswapIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" fill="#FF007A"/>
        <path d="M12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2ZM12 4C7.58172 4 4 7.58172 4 12C4 16.4183 7.58172 20 12 20C16.4183 20 20 16.4183 20 12C20 7.58172 16.4183 4 12 4Z" fill="#FFD2E8"/>
        <path d="M12 17.5C9.51472 17.5 7.5 15.4853 7.5 13C7.5 12.0163 7.85428 11.1158 8.45437 10.4286L6 8.5L7.5 7L10.1571 9.07143C10.7429 8.79464 11.3786 8.64286 12.0357 8.64286C14.521 8.64286 16.5357 10.6576 16.5357 13.1429C16.5357 15.6281 14.521 17.6429 12.0357 17.6429L12 17.5Z" fill="#FFD2E8"/>
    </svg>
);


export const ChevronDownIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
);

export const LoadingSpinner: React.FC = () => (
  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>
);

export const ErrorIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

export const BellIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
    </svg>
);

export const TrashIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
);