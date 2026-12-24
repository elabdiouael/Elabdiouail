/**
 * Walks Zelli proposes at the entrance, in walking order. A stop is 'visit:<exhibit id>' or
 * 'room:<room>'. A stop whose exhibit is not in the museum is skipped.
 */
export const ROUTES = {
  career: ['visit:tl-ofppt', 'visit:tl-freelance', 'visit:tl-kyntus', 'visit:cv-header', 'visit:skills', 'room:courtyard'],
  projects: ['visit:k-qualite', 'visit:diagblood', 'visit:voice-governance', 'visit:safevision', 'visit:meca-sanaati', 'visit:kyntus-nexus'],
};
