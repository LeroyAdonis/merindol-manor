import { LoadingScreen } from '@/components/ui/LoadingScreen';

export default function Loading() {
  return (
    <LoadingScreen
      // Keep the preload list conservative; add real hero model paths when available.
      preload={[]}
    />
  );
}
