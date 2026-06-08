'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function ExploreRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/discover');
  }, [router]);

  return (
    <div className="min-h-screen bg-[#0B1020] flex items-center justify-center text-slate-450 font-bold text-sm">
      Redirecting to Discover Hub...
    </div>
  );
}
