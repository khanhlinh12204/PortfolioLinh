export default function seededRandom(seed: number): number {
    const value = Math.sin((seed + 1) * 12.9898) * 43758.5453;
    return Math.round((value - Math.floor(value)) * 10000) / 10000;
}
