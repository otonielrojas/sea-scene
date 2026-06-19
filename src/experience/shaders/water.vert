uniform float uTime;
uniform float uWaveScale;

varying vec3 vWorldPosition;
varying vec3 vNormal;
varying vec3 vViewDirection;

vec3 gerstner(vec2 pos, float amplitude, float frequency, float speed, vec2 direction) {
  float phase = frequency * (dot(direction, pos) - speed * uTime);
  float sinP = sin(phase);
  float cosP = cos(phase);
  return vec3(
    direction.x * amplitude * cosP,
    amplitude * sinP,
    direction.y * amplitude * cosP
  );
}

void main() {
  vec3 pos = position;

  vec3 wave1 = gerstner(pos.xz, 0.35 * uWaveScale, 0.08, 0.6, normalize(vec2(1.0, 0.3)));
  vec3 wave2 = gerstner(pos.xz, 0.25 * uWaveScale, 0.12, 0.8, normalize(vec2(-0.4, 1.0)));
  vec3 wave3 = gerstner(pos.xz, 0.15 * uWaveScale, 0.2, 1.0, normalize(vec2(0.7, -0.6)));

  pos += wave1 + wave2 + wave3;

  float dx =
    gerstner(pos.xz + vec2(0.01, 0.0), 0.35 * uWaveScale, 0.08, 0.6, normalize(vec2(1.0, 0.3))).y +
    gerstner(pos.xz + vec2(0.01, 0.0), 0.25 * uWaveScale, 0.12, 0.8, normalize(vec2(-0.4, 1.0))).y +
    gerstner(pos.xz + vec2(0.01, 0.0), 0.15 * uWaveScale, 0.2, 1.0, normalize(vec2(0.7, -0.6))).y -
    (wave1.y + wave2.y + wave3.y);

  float dz =
    gerstner(pos.xz + vec2(0.0, 0.01), 0.35 * uWaveScale, 0.08, 0.6, normalize(vec2(1.0, 0.3))).y +
    gerstner(pos.xz + vec2(0.0, 0.01), 0.25 * uWaveScale, 0.12, 0.8, normalize(vec2(-0.4, 1.0))).y +
    gerstner(pos.xz + vec2(0.0, 0.01), 0.15 * uWaveScale, 0.2, 1.0, normalize(vec2(0.7, -0.6))).y -
    (wave1.y + wave2.y + wave3.y);

  vec3 normal = normalize(vec3(-dx * 5.0, 1.0, -dz * 5.0));

  vec4 worldPos = modelMatrix * vec4(pos, 1.0);
  vWorldPosition = worldPos.xyz;
  vNormal = normalize(mat3(modelMatrix) * normal);
  vViewDirection = normalize(cameraPosition - worldPos.xyz);

  gl_Position = projectionMatrix * viewMatrix * worldPos;
}