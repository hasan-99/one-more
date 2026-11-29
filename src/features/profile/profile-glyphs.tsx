import Svg, { Circle, G, Path } from 'react-native-svg';

import type { StrongFoot } from './profile-validation';

const footPath =
  'M9.5 22c-2.6 0-3.7-2.4-3.4-5.3.3-2.9 1.3-4.9 1.3-7.7C7.4 6.7 8.7 5.2 10.7 5.2s3.3 1.5 3.1 4.2c-.2 2.8-1.4 4.3-1.4 7.2 0 2.9-.9 5.4-2.9 5.4z';

function FootShape({ color }: { color: string }) {
  return (
    <>
      <Path d={footPath} fill={color} />
      <Circle cx="9.2" cy="2.9" r="1.3" fill={color} />
      <Circle cx="12" cy="2.6" r="1.1" fill={color} />
      <Circle cx="14.3" cy="3.4" r="1" fill={color} />
    </>
  );
}

export function FootGlyph({ foot, color }: { foot: StrongFoot; color: string }) {
  if (foot === 'both') {
    return (
      <Svg width={28} height={22} viewBox="0 0 30 24">
        <G transform="translate(17 1) scale(-0.85 0.85)">
          <FootShape color={color} />
        </G>
        <G transform="translate(12 1) scale(0.85)">
          <FootShape color={color} />
        </G>
      </Svg>
    );
  }
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24">
      <G transform={foot === 'left' ? 'translate(24 0) scale(-1 1)' : undefined}>
        <FootShape color={color} />
      </G>
    </Svg>
  );
}
