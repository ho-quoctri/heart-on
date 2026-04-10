import Svg, { Path } from "react-native-svg";

type Props = {
  size?: number;
};

export default function FacebookIcon({ size = 36 }: Props) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
    >
      <Path
        d="M36 0V36H0V0H36Z"
        fill="white"
        fillOpacity={0.01}
      />
      <Path
        d="M18 3C26.2842 3 33 9.71583 33 18C33 25.668 27.2454 31.991 19.8184 32.8906V22.583H23.874L24.7139 18H19.8115V16.3789C19.8115 13.9548 20.76 13.0245 23.2197 13.0244C23.9813 13.0244 24.5999 13.0433 24.9541 13.0791V8.92676C24.2817 8.74095 22.6447 8.55474 21.6963 8.55469C16.6864 8.55469 14.3761 10.9188 14.376 16.0244V18H11.2803V22.584H14.376V32.5586H14.377V32.5596C7.84279 30.9387 3 25.035 3 18C3 9.71583 9.71583 3 18 3Z"
        fill="#0866FF"
      />
    </Svg>
  );
}