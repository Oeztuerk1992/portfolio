/**
 * Small programs that run on the graphics card.
 * The vertex shader places each particle, the fragment shader paints it.
 */

/** Places every particle and lets it float and blink a little. */
export const VERTEX_SHADER = `
  attribute float aRandom;
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;
  varying float vRandom;
  varying float vBlink;

  void main() {
    vec3 floating = position;
    floating.x += 0.025 * sin(uTime * 0.8 + aRandom * 40.0);
    floating.y += 0.025 * cos(uTime * 0.7 + aRandom * 30.0);
    floating.z += 0.025 * sin(uTime * 0.6 + aRandom * 20.0);

    vec4 viewPosition = modelViewMatrix * vec4(floating, 1.0);
    gl_Position = projectionMatrix * viewPosition;

    // Particles further away look smaller.
    gl_PointSize = uSize * uPixelRatio * (0.35 + aRandom) / -viewPosition.z;

    vRandom = aRandom;
    vBlink = 0.8 + 0.2 * sin(uTime * 1.6 + aRandom * 60.0);
  }
`;

/** Paints a round glow in light blue or white, with a bright core in the middle. */
export const FRAGMENT_SHADER = `
  uniform vec3 uColorAccent;
  uniform vec3 uColorLight;
  varying float vRandom;
  varying float vBlink;

  void main() {
    float distanceToCenter = length(gl_PointCoord - 0.5);
    float softGlow = smoothstep(0.5, 0.0, distanceToCenter);
    float glow = pow(softGlow, 1.5);
    float core = pow(softGlow, 6.0);
    vec3 color = mix(uColorAccent, uColorLight, smoothstep(0.7, 1.0, vRandom));
    color += core * 0.35;
    gl_FragColor = vec4(color, (glow * 0.75 + core * 0.5) * vBlink);
  }
`;
