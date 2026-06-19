uniform vec3 uSkyColor;

varying vec3 vWorldPosition;
varying vec3 vNormal;
varying vec3 vViewDirection;

void main() {
  vec3 waterColor = vec3(0.118, 0.227, 0.290); // #1e3a4a
  vec3 normal = normalize(vNormal);

  float fresnel = pow(1.0 - max(dot(normal, vViewDirection), 0.0), 3.0);
  vec3 color = mix(waterColor, uSkyColor, fresnel * 0.65);

  float shoreDist = length(vWorldPosition.xz);
  float foam = smoothstep(35.0, 8.0, shoreDist);
  color = mix(color, vec3(0.85, 0.88, 0.9), foam * 0.35);

  vec3 lightDir = normalize(vec3(0.4, 0.8, 0.3));
  float spec = pow(max(dot(reflect(-vViewDirection, normal), lightDir), 0.0), 64.0);
  color += vec3(1.0) * spec * 0.25;

  gl_FragColor = vec4(color, 1.0);
}