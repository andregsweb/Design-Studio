interface LogoProps {
  width?: number;
  height?: number;
  className?: string;
}

export default function Logo({ width = 48, height = 44, className }: LogoProps) {
  return (
    <svg 
      width={width} 
      height={height} 
      viewBox="0 0 48 44" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path d="M25.9899 0.000659294L36.1268 2.69862L31.781 18.8089C26.1825 17.3189 22.8601 11.603 24.3602 6.04203L25.9899 0.000659294Z" fill="currentColor" />
      <path d="M31.781 18.8089L48 23.1257L45.2838 33.1946L39.2017 31.5758C33.6032 30.0858 30.2808 24.3699 31.781 18.8089Z" fill="currentColor" />
      <path d="M2.71618 33.194L0 23.125L16.219 18.8083C17.7191 24.3692 14.3968 30.0851 8.79832 31.5752L2.71618 33.194Z" fill="currentColor" />
      <path d="M16.219 18.8083L11.8732 2.69797L22.0101 0L23.6398 6.04137C25.1399 11.6023 21.8175 17.3182 16.219 18.8083Z" fill="currentColor" />
      <path d="M43.2964 36.6199L35.8757 43.9908L24.0025 32.1973C28.1009 28.1264 34.7456 28.1264 38.844 32.1973L43.2964 36.6199Z" fill="currentColor" />
      <path d="M24.0025 32.1973L12.1269 44L4.70613 36.629L9.15856 32.2064C13.2569 28.1356 19.9042 28.1264 24.0025 32.1973Z" fill="currentColor" />
    </svg>
  );
}
